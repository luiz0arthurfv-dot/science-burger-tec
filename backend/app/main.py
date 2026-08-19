"""
Science Burger Tech — Backend entry point (PLACEHOLDER).

This file is NOT a working API. It only documents how the future
FastAPI application is expected to be bootstrapped, so that when
backend work actually starts, the project structure does not need
to be reorganized again.

Planned responsibilities of this module:
  - create the FastAPI app instance;
  - register routers from app/routes/ (products, orders, contact);
  - configure CORS so the front-end (served separately as static
    files) can call the API during development;
  - wire up the database session (see app/database/).

Planned routes (see project README.md for the full list):
    GET    /api/products
    GET    /api/products/{id}
    POST   /api/orders
    GET    /api/orders/{id}
    POST   /api/contact

Example of what this file will look like once implemented:

    from fastapi import FastAPI
    from fastapi.middleware.cors import CORSMiddleware
    from app.routes import products, orders, contact

    app = FastAPI(title="Science Burger Tech API")

    app.add_middleware(
        CORSMiddleware,
        allow_origins=["*"],  # restrict in production
        allow_methods=["*"],
        allow_headers=["*"],
    )

    app.include_router(products.router, prefix="/api/products", tags=["products"])
    app.include_router(orders.router, prefix="/api/orders", tags=["orders"])
    app.include_router(contact.router, prefix="/api/contact", tags=["contact"])

    @app.get("/api/health")
    def health_check():
        return {"status": "ok"}

No functional code is implemented yet — this file intentionally
does nothing when run, to make clear that this stage of the
project is front-end only.
"""

# Intentionally left unimplemented. See docstring above.
