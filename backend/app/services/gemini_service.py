import google.generativeai as genai
import os
from typing import Dict, Optional

class GeminiService:
    def __init__(self, api_key: Optional[str] = None):
        self.api_key = api_key or os.getenv("GOOGLE_API_KEY")
        if not self.api_key:
            print("Warning: GOOGLE_API_KEY not found.")
        else:
            genai.configure(api_key=self.api_key)

    def generate_copy(self, prompt: str, system_instruction: str = None) -> str:
        if not self.api_key:
            return "Error: GOOGLE_API_KEY not configured."
            
        try:
            model = genai.GenerativeModel('gemini-1.5-flash', system_instruction=system_instruction)
            response = model.generate_content(prompt)
            return response.text
        except Exception as e:
            return f"Gemini Error: {str(e)}"

    def generate_image_description(self, image_data) -> str:
        # Multimodal capability placeholder
        pass
