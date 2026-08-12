import json
from typing import Dict, List
from fastapi import WebSocket
from backend.config.logging import logger


class WebSocketManager:
    """
    WebSocket Connection Manager for live agent thought streaming, booking progress updates,
    and real-time notifications to connected clients.
    """
    def __init__(self):
        self.active_connections: Dict[str, List[WebSocket]] = {}

    async def connect(self, user_id: str, websocket: WebSocket):
        await websocket.accept()
        if user_id not in self.active_connections:
            self.active_connections[user_id] = []
        self.active_connections[user_id].append(websocket)
        logger.info(f"[WebSocket] Client connected: user_id={user_id}")

    def disconnect(self, user_id: str, websocket: WebSocket):
        if user_id in self.active_connections:
            if websocket in self.active_connections[user_id]:
                self.active_connections[user_id].remove(websocket)
            if not self.active_connections[user_id]:
                del self.active_connections[user_id]
        logger.info(f"[WebSocket] Client disconnected: user_id={user_id}")

    async def send_agent_event(self, user_id: str, event_type: str, payload: dict):
        """Send summarized agent execution event (never raw chain-of-thought)"""
        message = {
            "event_type": event_type,
            "data": payload
        }
        if user_id in self.active_connections:
            for connection in self.active_connections[user_id]:
                try:
                    await connection.send_text(json.dumps(message))
                except Exception as e:
                    logger.error(f"[WebSocket Error] Failed to send message to user {user_id}: {str(e)}")


ws_manager = WebSocketManager()
