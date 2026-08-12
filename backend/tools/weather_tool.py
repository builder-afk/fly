from pydantic import BaseModel, Field
from backend.tools.base import BaseMCPTool


class WeatherToolInput(BaseModel):
    city: str = Field(..., description="Destination city name")
    date_str: str = Field(..., description="Date for forecast YYYY-MM-DD")


class WeatherTool(BaseMCPTool):
    name = "weather_forecast"
    description = "Fetch temperature forecast, weather conditions, and travel advisories for a destination."
    input_schema = WeatherToolInput
    timeout_seconds = 5.0

    async def _execute(self, args: WeatherToolInput):
        # Simulated weather forecast data integration
        return {
            "city": args.city,
            "date": args.date_str,
            "temperature_celsius": 22.5,
            "condition": "Partly Cloudy",
            "humidity": 65,
            "precipitation_chance": 10,
            "advisory": "Pleasant weather expected. Light jacket recommended for evenings."
        }
