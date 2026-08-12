from fastapi import APIRouter, WebSocket, WebSocketDisconnect
from backend.websocket.manager import ws_manager

router = APIRouter(tags=["WebSockets"])


@router.websocket("/ws/{user_id}")
async def websocket_endpoint(websocket: WebSocket, user_id: str):
    await ws_manager.connect(user_id, websocket)
    try:
        while True:
            # Keep-alive receive loop
            data = await websocket.receive_text()
            # Echo heartbeat ping/pong
            await websocket.send_text(f'{{"type": "pong", "payload": "{data}"}}')
    except WebSocketDisconnect:
        ws_manager.disconnect(user_id, websocket)
