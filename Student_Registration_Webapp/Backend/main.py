from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
from typing import List
from sqlalchemy import create_engine, Column, Integer, String
from sqlalchemy.orm import sessionmaker, declarative_base
import shutil
import os

# ---------------------------
# Database Setup
# ---------------------------

DATABASE_URL = "sqlite:///./students.db"
engine = create_engine(DATABASE_URL, connect_args={"check_same_thread": False})
SessionLocal = sessionmaker(bind=engine)
Base = declarative_base()

class StudentModel(Base):
    __tablename__ = "students"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, nullable=False)
    gender = Column(String, nullable=False)
    dob = Column(String, nullable=False)
    phone = Column(String, nullable=False)
    department = Column(String, nullable=False)
    level = Column(String, nullable=False)
    photo = Column(String, nullable=False)

Base.metadata.create_all(bind=engine)

# ---------------------------
# FastAPI App
# ---------------------------

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# Directories
UPLOAD_DIR = "uploads"
os.makedirs(UPLOAD_DIR, exist_ok=True)

app.mount("/uploads", StaticFiles(directory=UPLOAD_DIR), name="uploads")

# ---------------------------
# Pydantic Schema
# ---------------------------

class Student(BaseModel):
    id: int
    name: str
    email: str
    gender: str
    dob: str
    phone: str
    department: str
    level: str
    photo: str

    class Config:
        orm_mode = True

# ---------------------------
# API ROUTES
# ---------------------------

# Get all students
@app.get("/students", response_model=List[Student])
def get_students():
    db = SessionLocal()
    students = db.query(StudentModel).all()
    db.close()
    return students

# Create a new student
@app.post("/students", response_model=Student)
async def create_student(
    name: str = Form(...),
    email: str = Form(...),
    gender: str = Form(...),
    dob: str = Form(...),
    phone: str = Form(...),
    department: str = Form(...),
    level: str = Form(...),
    photo: UploadFile = File(...)
):
    db = SessionLocal()

    file_path = os.path.join(UPLOAD_DIR, photo.filename)
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(photo.file, buffer)

    student = StudentModel(
        name=name,
        email=email,
        gender=gender,
        dob=dob,
        phone=phone,
        department=department,
        level=level,
        photo=photo.filename
    )

    db.add(student)
    db.commit()
    db.refresh(student)
    db.close()
    return student

# Update a student
@app.put("/students/{student_id}", response_model=Student)
async def update_student(
    student_id: int,
    name: str = Form(...),
    email: str = Form(...),
    gender: str = Form(...),
    dob: str = Form(...),
    phone: str = Form(...),
    department: str = Form(...),
    level: str = Form(...),
    photo: UploadFile = File(None)
):
    db = SessionLocal()
    student = db.query(StudentModel).filter(StudentModel.id == student_id).first()

    if not student:
        db.close()
        raise HTTPException(status_code=404, detail="Student not found")

    if photo:
        new_path = os.path.join(UPLOAD_DIR, photo.filename)
        with open(new_path, "wb") as buffer:
            shutil.copyfileobj(photo.file, buffer)

        old_path = os.path.join(UPLOAD_DIR, student.photo)
        if os.path.exists(old_path):
            os.remove(old_path)

        student.photo = photo.filename

    student.name = name
    student.email = email
    student.gender = gender
    student.dob = dob
    student.phone = phone
    student.department = department
    student.level = level

    db.commit()
    db.refresh(student)
    db.close()

    return student

# Delete a student
@app.delete("/students/{student_id}")
def delete_student(student_id: int):
    db = SessionLocal()
    student = db.query(StudentModel).filter(StudentModel.id == student_id).first()

    if not student:
        db.close()
        raise HTTPException(status_code=404, detail="Student not found")

    photo_path = os.path.join(UPLOAD_DIR, student.photo)
    if os.path.exists(photo_path):
        os.remove(photo_path)

    db.delete(student)
    db.commit()
    db.close()

    return {"message": "Student deleted successfully"}
