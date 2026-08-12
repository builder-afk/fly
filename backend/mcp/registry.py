from typing import Dict
from backend.tools.base import BaseMCPTool
from backend.tools.flight_tool import FlightSearchTool
from backend.tools.hotel_tool import HotelSearchTool
from backend.tools.weather_tool import WeatherTool
from backend.tools.currency_tool import CurrencyTool


class MCPToolRegistry:
    def __init__(self):
        self._tools: Dict[str, BaseMCPTool] = {}
        self._register_default_tools()

    def _register_default_tools(self):
        self.register(FlightSearchTool())
        self.register(HotelSearchTool())
        self.register(WeatherTool())
        self.register(CurrencyTool())

    def register(self, tool: BaseMCPTool):
        self._tools[tool.name] = tool

    def get_tool(self, tool_name: str) -> BaseMCPTool:
        if tool_name not in self._tools:
            raise ValueError(f"MCP Tool '{tool_name}' not found in registry.")
        return self._tools[tool_name]

    def list_tools(self) -> Dict[str, dict]:
        return {
            name: {
                "description": tool.description,
                "input_schema": tool.input_schema.model_json_schema()
            }
            for name, tool in self._tools.items()
        }


tool_registry = MCPToolRegistry()
