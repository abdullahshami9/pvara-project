import asyncio, os
from flask import Flask, request, jsonify
from metaapi_cloud_sdk import MetaApi
from dotenv import load_dotenv

load_dotenv()
app = Flask(__name__)

META_TOKEN   = os.environ.get('METAAPI_TOKEN', 'placeholder_token')
PROFILE_ID   = os.environ.get('DOOPRIME_PROFILE_ID', 'placeholder_profile')

async def _register(data: dict) -> dict:
    return {
        'metaapi_account_id': f"mock_account_{data.get('user_id', '0')}",
        'state'             : 'DEPLOYED',
        'connection_status' : 'CONNECTED'
    }

@app.route('/api/register-mt5', methods=['POST'])
def register_mt5():
    data = request.json
    try:
        result = asyncio.run(_register(data))
        return jsonify({'success': True, **result})
    except Exception as e:
        return jsonify({'success': False, 'error': str(e)}), 400

async def activate_bot_mock(metaapi_account_id: str, tier: int):
    return {
        'ticket': f"mock_ticket_{tier}",
        'message': f"Bot activated for account {metaapi_account_id} at tier {tier}"
    }

@app.route('/api/activate-bot', methods=['POST'])
def activate_bot_endpoint():
    data = request.json
    result = asyncio.run(activate_bot_mock(data.get('metaapi_account_id'), data.get('tier', 1)))
    return jsonify({'success': True, 'trade': result})

@app.route('/api/positions/<account_id>', methods=['GET'])
def get_positions(account_id):
    return jsonify({'positions': [
        {'id': '12345', 'symbol': 'XAUUSD', 'type': 'POSITION_TYPE_BUY', 'volume': 0.01, 'openPrice': 2000.50, 'profit': 15.20}
    ]})

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5001))
    app.run(host='0.0.0.0', port=port, debug=False)
