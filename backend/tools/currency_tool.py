from pydantic import BaseModel, Field
from backend.tools.base import BaseMCPTool


class CurrencyToolInput(BaseModel):
    amount: float = Field(..., description="Amount to convert")
    from_currency: str = Field(..., description="Source currency code (e.g. USD)")
    to_currency: str = Field(..., description="Target currency code (e.g. JPY, EUR)")


class CurrencyTool(BaseMCPTool):
    name = "currency_converter"
    description = "Convert prices between international currencies using exchange rates."
    input_schema = CurrencyToolInput
    timeout_seconds = 5.0

    async def _execute(self, args: CurrencyToolInput):
        rates = {
            "USD": 1.0,
            "EUR": 0.92,
            "GBP": 0.78,
            "JPY": 155.20,
            "CAD": 1.36,
            "AUD": 1.52
        }
        from_rate = rates.get(args.from_currency.upper(), 1.0)
        to_rate = rates.get(args.to_currency.upper(), 1.0)
        
        converted = (args.amount / from_rate) * to_rate
        return {
            "amount": args.amount,
            "from_currency": args.from_currency.upper(),
            "to_currency": args.to_currency.upper(),
            "converted_amount": round(converted, 2),
            "exchange_rate": round(to_rate / from_rate, 4)
        }
