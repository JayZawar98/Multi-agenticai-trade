from datetime import datetime
import json
import uuid
from typing import Dict, List, Optional
from utils.database import Database
import logging

logger = logging.getLogger(__name__)

class EventLog:
    """
    Append-only event log for the trading system.
    """
    
    def __init__(self):
        # We assume Database is initialized globally for now
        pass

    def append(self, event_type: str, agent_id: str, data: Dict, action_id: Optional[str] = None, causation_id: Optional[str] = None) -> str:
        """
        Append a new event to the log.
        Returns the generated event_id.
        """
        event_id = str(uuid.uuid4())
        
        # Simple sequence number generation (concurrency-safe way would be using a sequence in DB)
        # We will let the DB handle the sequence via BIGSERIAL if we insert without it? 
        # The schema has `sequence_number BIGINT NOT NULL`. We should probably let DB handle it or fetch it.
        # Actually, if the DB column is SERIAL/BIGSERIAL, we don't need to provide it.
        # Let's check schema: `id BIGSERIAL PRIMARY KEY`.
        # But `sequence_number` is a separate column `sequence_number BIGINT NOT NULL`.
        # This implies a logical sequence, maybe per aggregate?
        # For simplicity, we'll use a transaction to get the next sequence number or use the `id` as proxy if acceptable.
        # Strict implementation: locking table to get next sequence or using a DB sequence.
        
        query = """
        INSERT INTO event_log (
            event_id, event_type, agent_id, action_id, data, causation_event_id, sequence_number
        ) VALUES (
            %s, %s, %s, %s, %s, %s, (SELECT COALESCE(MAX(sequence_number), 0) + 1 FROM event_log)
        ) RETURNING event_id;
        """
        
        with Database.get_cursor(commit=True) as cursor:
            cursor.execute(query, (
                event_id,
                event_type,
                agent_id,
                action_id,
                json.dumps(data, default=str), # Handle datetime serialization
                causation_id
            ))
            result = cursor.fetchone()
            if result:
                 logger.info(f"Event logged: {event_type} by {agent_id}")
                 return result[0]
            return None

    def get_events(self, limit: int = 100, offset: int = 0) -> List[Dict]:
        """
        Retrieve recent events.
        """
        query = """
        SELECT event_id, timestamp, event_type, agent_id, data, sequence_number
        FROM event_log
        ORDER BY sequence_number DESC
        LIMIT %s OFFSET %s;
        """
        
        with Database.get_cursor() as cursor:
            cursor.execute(query, (limit, offset))
            rows = cursor.fetchall()
            
            events = []
            for row in rows:
                events.append({
                    "event_id": row[0],
                    "timestamp": row[1],
                    "event_type": row[2],
                    "agent_id": row[3],
                    "data": row[4], # jsonb is automatically deserialized by psycopg2
                    "sequence_number": row[5]
                })
            return events
