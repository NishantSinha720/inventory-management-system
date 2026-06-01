from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.customer import Customer
from app.models.product import Product

router = APIRouter()

@router.post("/orders")
def create_order(order: dict, db: Session = Depends(get_db)):

    customer = db.query(Customer).filter(
        Customer.id == order["customer_id"]
    ).first()

    if not customer:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    product = db.query(Product).filter(
        Product.id == order["product_id"]
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    quantity = order["quantity"]

    if product.stock_quantity < quantity:
        raise HTTPException(
            status_code=400,
            detail="Insufficient stock"
        )

    product.stock_quantity -= quantity

    db.commit()

    return {
        "message": "Order created",
        "remaining_stock": product.stock_quantity
    }

@router.get("/orders")
def get_orders():
    return {"message": "Orders API Working"}