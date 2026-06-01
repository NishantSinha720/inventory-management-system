from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import get_db
from app.models.product import Product

router = APIRouter()

@router.post("/products")
def create_product(product: dict, db: Session = Depends(get_db)):

    existing = db.query(Product).filter(
        Product.sku == product["sku"]
    ).first()

    if existing:
        raise HTTPException(
            status_code=400,
            detail="SKU already exists"
        )

    new_product = Product(
        name=product["name"],
        sku=product["sku"],
        price=product["price"],
        stock_quantity=product["stock_quantity"]
    )

    db.add(new_product)
    db.commit()
    db.refresh(new_product)

    return {
        "message": "Product created",
        "id": new_product.id
    }

@router.get("/products")
def get_products(db: Session = Depends(get_db)):
    return db.query(Product).all()