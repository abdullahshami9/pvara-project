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

contract ProfitDistributor is ReentrancyGuard {
    IERC20 public usdt;
    address public owner;

    event ProfitSent(address indexed user, uint256 amount, string period);

    modifier onlyOwner() { require(msg.sender == owner, "Not owner"); _; }
    constructor(address _usdt) { usdt = IERC20(_usdt); owner = msg.sender; }

    function batchDistribute(
        address[] calldata users,
        uint256[] calldata amounts,
        string  calldata period
    ) external onlyOwner nonReentrant {
        require(users.length == amounts.length, "Length mismatch");
        uint256 total = 0;
        for (uint i = 0; i < amounts.length; i++) total += amounts[i];

        usdt.transferFrom(msg.sender, address(this), total);

        for (uint i = 0; i < users.length; i++) {
            if (amounts[i] > 0) {
                usdt.transfer(users[i], amounts[i]);
                emit ProfitSent(users[i], amounts[i], period);
            }
        }
    }
}
