// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

// Simple mock IERC20 for demonstration
interface IERC20 {
    function transferFrom(address sender, address recipient, uint256 amount) external returns (bool);
    function transfer(address recipient, uint256 amount) external returns (bool);
}

contract ReentrancyGuard {
    uint256 private constant _NOT_ENTERED = 1;
    uint256 private constant _ENTERED = 2;
    uint256 private _status;

    constructor() {
        _status = _NOT_ENTERED;
    }

    modifier nonReentrant() {
        require(_status != _ENTERED, "ReentrancyGuard: reentrant call");
        _status = _ENTERED;
        _;
        _status = _NOT_ENTERED;
    }
}

contract PvaraPool is ReentrancyGuard {
    IERC20 public usdt;
    address public owner;
    uint256 public constant THRESHOLD = 1000 * 1e6;  // $1000 in USDT (6 decimals)
    uint256 public constant MAX_CAP   = 50000 * 1e6; // $50,000 max per pool

    struct Member { uint256 deposit; uint256 sharesBps; bool active; }
    mapping(address => Member) public members;
    address[] public memberList;
    uint256 public totalDeposited;
    bool public botActive;

    event Deposited(address indexed user, uint256 amount);
    event PoolReady(uint256 total);
    event Distributed(uint256 totalProfit);
    event Withdrawn(address indexed user, uint256 amount);

    modifier onlyOwner() { require(msg.sender == owner, "Not owner"); _; }

    constructor(address _usdt) { usdt = IERC20(_usdt); owner = msg.sender; }

    function deposit(uint256 amount) external nonReentrant {
        require(amount > 0 && totalDeposited + amount <= MAX_CAP, "Invalid amount");
        usdt.transferFrom(msg.sender, address(this), amount);

        if (!members[msg.sender].active) { memberList.push(msg.sender); }
        members[msg.sender].deposit += amount;
        members[msg.sender].active = true;
        totalDeposited += amount;

        // Recalculate all shares (basis points: 10000 = 100%)
        for (uint i = 0; i < memberList.length; i++) {
            address m = memberList[i];
            if (members[m].active) {
                members[m].sharesBps = (members[m].deposit * 10000) / totalDeposited;
            }
        }

        emit Deposited(msg.sender, amount);
        if (totalDeposited >= THRESHOLD && !botActive) emit PoolReady(totalDeposited);
    }

    function distribute(uint256 totalProfit) external onlyOwner nonReentrant {
        usdt.transferFrom(msg.sender, address(this), totalProfit);
        for (uint i = 0; i < memberList.length; i++) {
            address m = memberList[i];
            if (members[m].active) {
                uint256 share = (totalProfit * members[m].sharesBps) / 10000;
                if (share > 0) usdt.transfer(m, share);
            }
        }
        emit Distributed(totalProfit);
    }
}
