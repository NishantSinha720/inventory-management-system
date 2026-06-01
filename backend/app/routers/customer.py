from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.customer import Customer

router = APIRouter()

@router.post("/customers")
def create_customer(customer: dict, db: Session = Depends(get_db)):

    existing = db.query(Customer).filter(
        Customer.email == customer["email"]
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="Email already exists"
        )

    new_customer = Customer(
        name=customer["name"],
        email=customer["email"],
        phone=customer["phone"]
    )

    db.add(new_customer)
    db.commit()
    db.refresh(new_customer)

    return {
        "message": "Customer created",
        "id": new_customer.id
    }

@router.get("/customers")
def get_customers(db: Session = Depends(get_db)):
    return db.query(Customer).all()