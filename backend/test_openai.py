from openai import OpenAI
import os
from dotenv import load_dotenv

load_dotenv()

api_key = os.getenv("OPENAI_API_KEY")
print(f"API Key present: {bool(api_key)}")

try:
    client = OpenAI(api_key=api_key)
    print("Client initialized")
    
    # Simple generation test without calling API to save cost/time, just checking client init
    # actually let's try a very small call if possible, or just print success
    print("OpenAI Sync Client created successfully without proxy error")

except Exception as e:
    print(f"Error initializing client: {e}")
