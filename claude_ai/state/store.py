from decimal import Decimal
from typing import Optional, Dict, List
from utils.database import Database
import logging
from datetime import datetime

logger = logging.getLogger(__name__)

class StateStore:
    """
    Manages the current state of the system (Balance, Positions, Status).
    """

    def __init__(self):
        pass

    def initialize_state(self, initial_cash: float):
        """
        Initialize the system state if it doesn't exist.
        """
        query_check = "SELECT id FROM system_state LIMIT 1;"
        
        with Database.get_cursor(commit=True) as cursor:
            cursor.execute(query_check)
            if cursor.fetchone():
                logger.info("System state already initialized.")
                return

            query_init = """
            INSERT INTO system_state (
                status, cash_balance, buying_power, total_equity, daily_pnl, risk_used_percent, metadata
            ) VALUES (
                'ACTIVE', %s, %s, %s, 0.0, 0.0, '{}'
            );
            """
            cursor.execute(query_init, (initial_cash, initial_cash, initial_cash))
            logger.info(f"System state initialized with ${initial_cash}")

    def get_state(self) -> Dict:
        """
        Get the current system state.
        """
        query = """
        SELECT status, cash_balance, buying_power, total_equity, daily_pnl, risk_used_percent
        FROM system_state
        ORDER BY id DESC LIMIT 1;
        """
        
        with Database.get_cursor() as cursor:
            cursor.execute(query)
            row = cursor.fetchone()
            if row:
                return {
                    "status": row[0],
                    "cash_balance": float(row[1]),
                    "buying_power": float(row[2]),
                    "total_equity": float(row[3]),
                    "daily_pnl": float(row[4]),
                    "risk_used_percent": float(row[5])
                }
            return {}

    def update_balance(self, new_cash: float, new_equity: float):
        """
        Update the system balance.
        """
        query = """
        UPDATE system_state
        SET cash_balance = %s, total_equity = %s, timestamp = NOW()
        WHERE id = (SELECT id FROM system_state ORDER BY id DESC LIMIT 1);
        """
        
        with Database.get_cursor(commit=True) as cursor:
            cursor.execute(query, (new_cash, new_equity))
            logger.info(f"Balance updated: Cash=${new_cash}, Equity=${new_equity}")

    def save_action(self, action_data: Dict):
        """
        Save a proposed/executed action.
        """
        # This mirrors the 'actions' table schema
        query = """
        INSERT INTO actions (
            action_type, symbol, quantity, price, stop_loss, take_profit,
            strategy_id, confidence, reasoning, status, valid_until,
            market_snapshot, risk_assessment
        ) VALUES (
            %(action_type)s, %(symbol)s, %(quantity)s, %(price)s, %(stop_loss)s, %(take_profit)s,
            %(strategy_id)s, %(confidence)s, %(reasoning)s, %(status)s, %(valid_until)s,
            %(market_snapshot)s, %(risk_assessment)s
        ) RETURNING id;
        """
        
        # Ensure dict keys match SQL parameters
        # reasoning, market_snapshot, risk_assessment should be json strings if not using jsonb adapter automatically?
        # psycopg2 handles dict to jsonb conversion if configured, strict string dumping is safer.
        
        import json
        safe_data = action_data.copy()
        for k in ['reasoning', 'market_snapshot', 'risk_assessment']:
            if isinstance(safe_data.get(k), (dict, list)):
                safe_data[k] = json.dumps(safe_data[k], default=str)

        with Database.get_cursor(commit=True) as cursor:
            cursor.execute(query, safe_data)
            action_id = cursor.fetchone()[0]
            logger.info(f"Action saved: {action_id}")
            return action_id

    def get_open_positions(self) -> List[Dict]:
        """
        Get all open positions (status='OPEN').
        """
        query = """
        SELECT id, symbol, quantity, entry_price, current_price, stop_loss, take_profit
        FROM positions
        WHERE status = 'OPEN';
        """
        
        with Database.get_cursor() as cursor:
            cursor.execute(query)
            rows = cursor.fetchall()
            positions = []
            for row in rows:
                positions.append({
                    "id": row[0],
                    "symbol": row[1],
                    "quantity": float(row[2]),
                    "entry_price": float(row[3]),
                    "current_price": float(row[4]) if row[4] else None,
                    "stop_loss": float(row[5]),
                    "take_profit": float(row[6])
                })
            return positions
