from fastapi import FastAPI, Depends, HTTPException
from sqlalchemy.orm import Session
from backend import models
from backend.database import engine, get_db
from backend.schemas import ToDoList
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

origins = [
    "http://localhost:5173"
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

models.Base.metadata.create_all(bind=engine)

@app.get("/list")
def get_all_list(db: Session = Depends(get_db)):
    items = db.query(models.ToDoList).all()
    return items

@app.get("/list/{id}")
def get_list_by_id(id: int, db: Session = Depends(get_db)):
    item = db.query(models.ToDoList).filter(models.ToDoList.id == id).first()
    if item is None:
        raise HTTPException(status_code=404, detail="Item not found")
    return item

@app.post("/list")
def add_to_list(todolist: ToDoList,db: Session = Depends(get_db)):
    item = models.ToDoList(**todolist.model_dump())
    db.add(item)
    db.commit()
    db.refresh(item)
    return item

@app.put("/list/{id}")
def update_list_by_id(id: int, todolist: ToDoList, db: Session = Depends(get_db)):
    item = db.query(models.ToDoList).filter(models.ToDoList.id == id).first()
    if item:
        item.title = todolist.title
        item.description = todolist.description
        item.is_completed = todolist.is_completed
        db.commit()
        db.refresh(item)
        return item
    else:
        raise HTTPException(status_code=404, detail="Item not found")

@app.delete("/list/{id}")
def delete_list_by_id(id: int, db: Session = Depends(get_db)):
    item = db.query(models.ToDoList).filter(models.ToDoList.id == id).first()
    if item:
        db.delete(item)
        db.commit()
        return {"message": "Item deleted successfully"}
    else:
        raise HTTPException(status_code=404, detail="Item not found")



