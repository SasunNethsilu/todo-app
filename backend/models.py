from sqlalchemy.ext.declarative import declarative_base
from sqlalchemy import Column, Integer, String ,Boolean, DateTime
from datetime import datetime


Base = declarative_base()

class ToDoList(Base):

    __tablename__ = "todo_list"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String(300))
    description = Column(String(300))
    is_completed = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.now)
