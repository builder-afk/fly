from typing import Dict, Any, List


class DecisionEngine:
    """
    Weighted scoring decision engine to evaluate and rank itineraries based on:
    - Budget compliance
    - Flight layovers & duration
    - Hotel rating & location match
    - Risk & refundability
    - User preferences
    """

    @staticmethod
    def score_itinerary(
        flight: Dict[str, Any],
        hotel: Dict[str, Any],
        budget_limit: float | None = None,
        preferences: Dict[str, Any] | None = None
    ) -> Dict[str, Any]:
        preferences = preferences or {}
        
        # 1. Budget Score (Weight: 30%)
        total_cost = flight.get("price", 0) + hotel.get("total_price", 0)
        if budget_limit and budget_limit > 0:
            if total_cost <= budget_limit:
                budget_score = 1.0 - (total_cost / budget_limit) * 0.3  # closer to budget is fine, remaining budget bonus
            else:
                budget_score = max(0.0, 1.0 - ((total_cost - budget_limit) / budget_limit))
        else:
            budget_score = 0.85

        # 2. Comfort & Layover Score (Weight: 25%)
        layovers = flight.get("layovers", 0)
        comfort_score = 1.0 if layovers == 0 else (0.7 if layovers == 1 else 0.4)

        # 3. Hotel Quality Score (Weight: 25%)
        hotel_review = hotel.get("review_score", 8.0)
        hotel_score = min(1.0, hotel_review / 10.0)

        # 4. Refundability & Policy Score (Weight: 20%)
        refund_policy = flight.get("refund_policy", "non-refundable")
        policy_score = 1.0 if refund_policy == "refundable" else 0.6

        # Weighted final score
        final_score = (
            (budget_score * 0.30) +
            (comfort_score * 0.25) +
            (hotel_score * 0.25) +
            (policy_score * 0.20)
        )
        final_score = round(min(1.0, max(0.0, final_score)), 3)

        reasoning = (
            f"Itinerary scored {final_score * 100:.1f}/100. "
            f"Includes {flight.get('airline')} ({flight.get('flight_number')}) with {layovers} layover(s) "
            f"and {hotel.get('hotel_name')} ({hotel.get('star_rating')}★, rated {hotel_review}/10). "
            f"Total cost: ${total_cost:.2f} USD."
        )

        return {
            "score": final_score,
            "total_cost": total_cost,
            "budget_score": round(budget_score, 2),
            "comfort_score": round(comfort_score, 2),
            "hotel_score": round(hotel_score, 2),
            "reasoning": reasoning
        }
