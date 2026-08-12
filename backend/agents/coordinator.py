from typing import Dict, Any
from backend.agents.state import AgentState
from backend.tools.flight_tool import FlightSearchTool
from backend.tools.hotel_tool import HotelSearchTool
from backend.tools.weather_tool import WeatherTool
from backend.services.decision_engine import DecisionEngine
from backend.config.logging import logger


class AgentCoordinator:
    """
    Coordinator Agent managing the autonomous travel planning graph workflow.
    Directs Planner -> Flight Agent -> Hotel Agent -> Weather & Risk -> Budget/Decision Engine.
    """

    async def execute_trip_planning(self, state: AgentState) -> AgentState:
        logger.info(f"[Coordinator] Starting trip planning execution for trip_id: {state.trip_id}")
        
        # 1. Planner Agent (Parse intent & default values if unstated)
        state = await self._run_planner_agent(state)
        
        # 2. Flight Agent
        state = await self._run_flight_agent(state)
        
        # 3. Hotel Agent
        state = await self._run_hotel_agent(state)
        
        # 4. Weather & Risk Agent
        state = await self._run_weather_risk_agent(state)
        
        # 5. Budget & Decision Engine (Combine & Score Itineraries)
        state = await self._run_decision_engine(state)
        
        # 6. Set Human Approval Checkpoint
        state.approval_requested = True
        state.approval_status = "pending"
        state.current_agent = "HumanApprovalCheckpoint"
        
        logger.info(f"[Coordinator] Trip planning complete. Selected itinerary score: {state.selected_itinerary.get('score') if state.selected_itinerary else 'N/A'}")
        return state

    async def _run_planner_agent(self, state: AgentState) -> AgentState:
        state.current_agent = "PlannerAgent"

        # Default fallback defaults if prompt parsing
        if not state.origin:
            state.origin = "SFO"
        if not state.destination:
            state.destination = "TYO"
        if not state.start_date:
            state.start_date = "2026-09-15"
        if not state.end_date:
            state.end_date = "2026-09-22"
            
        state.execution_history.append({"agent": "PlannerAgent", "status": "completed"})
        return state

    async def _run_flight_agent(self, state: AgentState) -> AgentState:
        state.current_agent = "FlightAgent"
        flight_tool = FlightSearchTool()
        
        res = await flight_tool.run({
            "origin": state.origin,
            "destination": state.destination,
            "departure_date": state.start_date,
            "return_date": state.end_date,
            "passengers": 1
        })
        
        if res["success"]:
            state.flight_options = res["data"]
        else:
            state.error = f"Flight search failed: {res['error']}"
            
        state.execution_history.append({"agent": "FlightAgent", "status": "completed" if res["success"] else "failed"})
        return state

    async def _run_hotel_agent(self, state: AgentState) -> AgentState:
        state.current_agent = "HotelAgent"
        hotel_tool = HotelSearchTool()
        
        res = await hotel_tool.run({
            "location": state.destination,
            "check_in": state.start_date,
            "check_out": state.end_date,
            "guests": 1
        })
        
        if res["success"]:
            state.hotel_options = res["data"]
        else:
            state.error = f"Hotel search failed: {res['error']}"
            
        state.execution_history.append({"agent": "HotelAgent", "status": "completed" if res["success"] else "failed"})
        return state

    async def _run_weather_risk_agent(self, state: AgentState) -> AgentState:
        state.current_agent = "WeatherRiskAgent"
        weather_tool = WeatherTool()
        
        res = await weather_tool.run({
            "city": state.destination,
            "date_str": state.start_date
        })
        if res["success"]:
            state.weather_info = res["data"]
            
        state.visa_required = False
        state.risk_assessment = {"risk_level": "low", "security_advisory": "Normal precautions"}
        state.execution_history.append({"agent": "WeatherRiskAgent", "status": "completed"})
        return state

    async def _run_decision_engine(self, state: AgentState) -> AgentState:
        state.current_agent = "BudgetDecisionEngine"
        
        proposed = []
        best_score = -1.0
        best_itinerary = None
        
        for flight in state.flight_options:
            for hotel in state.hotel_options:
                eval_res = DecisionEngine.score_itinerary(
                    flight=flight,
                    hotel=hotel,
                    budget_limit=state.budget_limit,
                    preferences=state.preferences
                )
                
                itin = {
                    "score": eval_res["score"],
                    "total_cost": eval_res["total_cost"],
                    "currency": "USD",
                    "reasoning": eval_res["reasoning"],
                    "flight": flight,
                    "hotel": hotel,
                    "daily_schedule": [
                        {"day": 1, "activity": f"Arrival in {state.destination}, check-in at {hotel['hotel_name']}"},
                        {"day": 2, "activity": "Main Conference / Sightseeing"},
                        {"day": 7, "activity": "Departure flight back to origin"}
                    ]
                }
                proposed.append(itin)
                if eval_res["score"] > best_score:
                    best_score = eval_res["score"]
                    best_itinerary = itin
                    
        state.proposed_itineraries = proposed
        state.selected_itinerary = best_itinerary
        state.decision_reasoning = best_itinerary["reasoning"] if best_itinerary else "No valid itinerary found"
        state.execution_history.append({"agent": "BudgetDecisionEngine", "status": "completed"})
        return state


coordinator = AgentCoordinator()
