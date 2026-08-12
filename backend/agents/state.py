from typing import Dict, Any, List, Optional
from pydantic import BaseModel, Field


class AgentState(BaseModel):
    trip_id: str
    user_id: str
    user_prompt: str
    
    # Parsed intent & constraints
    origin: Optional[str] = None
    destination: Optional[str] = None
    start_date: Optional[str] = None
    end_date: Optional[str] = None
    budget_limit: Optional[float] = None
    preferences: Dict[str, Any] = Field(default_factory=dict)
    
    # Agent findings
    flight_options: List[Dict[str, Any]] = Field(default_factory=list)
    hotel_options: List[Dict[str, Any]] = Field(default_factory=list)
    weather_info: Optional[Dict[str, Any]] = None
    visa_required: bool = False
    visa_details: Optional[str] = None
    risk_assessment: Optional[Dict[str, Any]] = None
    
    # Itinerary proposals & decision scores
    proposed_itineraries: List[Dict[str, Any]] = Field(default_factory=list)
    selected_itinerary: Optional[Dict[str, Any]] = None
    decision_reasoning: Optional[str] = None
    
    # Human approval checkpoint
    approval_requested: bool = False
    approval_status: str = "pending"  # pending, approved, rejected
    
    # Agent execution audit
    current_agent: str = "Coordinator"
    execution_history: List[Dict[str, Any]] = Field(default_factory=list)
    retry_count: int = 0
    error: Optional[str] = None
