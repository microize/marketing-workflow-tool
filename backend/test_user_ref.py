from openai import OpenAI
import os
from dotenv import load_dotenv

load_dotenv()

print("Initializing OpenAI client...")
try:
    client = OpenAI()
    print("Client initialized successfully.")
    
    # We won't actually call the API to save credits/time unless init works
    # But to be sure, let's try a dry run or just print attributes
    print(f"Client base URL: {client.base_url}")
    
except Exception as e:
    print(f"CRITICAL ERROR: {e}")
