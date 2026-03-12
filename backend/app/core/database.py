from motor.motor_asyncio import AsyncIOMotorClient
from .config import settings

client: AsyncIOMotorClient = None
db = None

async def connect_to_mongo():
    global client, db
    client = AsyncIOMotorClient(settings.MONGODB_URI)
    db = client[settings.DATABASE_NAME]
    # Create indexes
    await db.users.create_index("email", unique=True)
    await db.organizations.create_index("name")
    print(f"[OK] Connected to MongoDB: {settings.DATABASE_NAME}")

async def close_mongo_connection():
    global client
    if client:
        client.close()
        print("[INFO] MongoDB connection closed")

def get_db():
    return db
