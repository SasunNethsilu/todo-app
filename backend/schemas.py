from datetime import datetime
from pydantic import BaseModel

class ToDoList(BaseModel):
    title: str
    description: str
    is_completed: bool = False
    created_at: datetime = datetime.now()

