import asyncio
import time
from abc import ABC, abstractmethod
from typing import Dict, Any, Type
from pydantic import BaseModel
from backend.config.logging import logger


class BaseMCPTool(ABC):
    name: str
    description: str
    input_schema: Type[BaseModel]
    timeout_seconds: float = 10.0

    async def run(self, input_data: Dict[str, Any]) -> Dict[str, Any]:
        """Execute tool with input validation, timeout, metrics, and exception boundary"""
        start_time = time.time()
        logger.info(f"[MCP Tool Execution] Tool: {self.name} | Input: {input_data}")
        
        try:
            # Validate input using Pydantic schema
            validated_args = self.input_schema(**input_data)
            
            # Run tool implementation with async timeout
            result = await asyncio.wait_for(
                self._execute(validated_args),
                timeout=self.timeout_seconds
            )
            duration_ms = (time.time() - start_time) * 1000
            logger.info(f"[MCP Tool Success] Tool: {self.name} | Duration: {duration_ms:.2f}ms")
            
            return {
                "success": True,
                "data": result,
                "duration_ms": duration_ms,
                "error": None
            }
        except asyncio.TimeoutError:
            duration_ms = (time.time() - start_time) * 1000
            logger.error(f"[MCP Tool Timeout] Tool: {self.name} exceeded {self.timeout_seconds}s timeout")
            return {
                "success": False,
                "data": None,
                "duration_ms": duration_ms,
                "error": f"Tool execution timed out after {self.timeout_seconds} seconds"
            }
        except Exception as e:
            duration_ms = (time.time() - start_time) * 1000
            logger.exception(f"[MCP Tool Error] Tool: {self.name} failed: {str(e)}")
            return {
                "success": False,
                "data": None,
                "duration_ms": duration_ms,
                "error": str(e)
            }

    @abstractmethod
    async def _execute(self, args: BaseModel) -> Any:
        pass
