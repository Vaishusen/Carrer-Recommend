# from fastapi import FastAPI
# from Database import db

# app = FastAPI()

# @app.get("/")
# def home():
#     return {
#         "database": db.name,
#         "message": "Career Guidance API Running"
#     }



# First Data Insert Test
from fastapi import FastAPI
from Models import UserSignup
from Models import UserLogin
from Database import users_collection
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():
    return {"message": "API Running"}

# Signup API

@app.post("/signup")
def signup(user: UserSignup):

    existing_user = users_collection.find_one(
        {"email": user.email}
    )

    if existing_user:
        return {
            "message": "Account already exists",
            "redirect": "login"
        }

    users_collection.insert_one({
        "name": user.name,
        "email": user.email,
        "password": user.password
    })

    return {
        "message": "Signup Successful"
    }

# Login API

@app.post("/login")
def login(user: UserLogin):

    existing_user = users_collection.find_one(
        {"email": user.email}
    )

    if not existing_user:
        return {
            "message": "User Not Found"
        }

    if existing_user["password"] != user.password:
        return {
            "message": "Wrong Password"
        }

    return {
        "message": "Login Successful"
    }