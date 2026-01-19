from openai import OpenAI
from typing import Dict
import os

class OpenAIService:
    def __init__(self, api_key: str):
        # Use synchronous client with default settings (reads env vars)
        # This matches the user's working reference code
        self.client = OpenAI()
    
    def generate_image(
        self, 
        prompt: str, 
        size: str = "1024x1024",
        quality: str = "standard",
        style: str = "vivid"
    ) -> Dict[str, str]:
        """
        Generate an image using DALL-E 3
        
        Args:
            prompt: Text description of the image
            size: Image dimensions (1024x1024, 1792x1024, 1024x1792)
            quality: standard or hd
            style: vivid or natural
            
        Returns:
            Dictionary with image_url and revised_prompt
        """
        response = self.client.images.generate(
            model="dall-e-3",
            prompt=prompt,
            size=size,
            quality=quality,
            style=style,
            n=1
        )
        
        return {
            "image_url": response.data[0].url,
            "revised_prompt": response.data[0].revised_prompt
        }

    def generate_copy(
        self, 
        product: str, 
        goal: str,
        context: Dict[str, str] = None,
        framework: str = 'none',
        length_preset: str = 'short',
        audience: Dict[str, str] = None
    ) -> str:
        """
        Generate marketing copy using GPT-4 with copywriting frameworks
        """
        context = context or {}
        audience = audience or {}
        
        tone = context.get('tone', 'Professional')
        
        # Format Audience String
        audience_str = ""
        if audience:
            audience_str = f"Target Audience: {audience.get('age', '')} {audience.get('gender', '')} {audience.get('description', '')}. "
            if audience.get('pain_points'):
                audience_str += f"Pain Points: {audience.get('pain_points')}. "
            if audience.get('desires'):
                audience_str += f"Desires: {audience.get('desires')}."

        # Define length constraints
        
        # Define length constraints
        length_limits = {
            'tweet': 280,
            'caption': 125,
            'short': 500,
            'medium': 1000,
            'long': 2000
        }
        max_chars = length_limits.get(length_preset, 500)
        
        # Framework-specific prompts
        framework_instructions = {
            'aida': """Use the AIDA framework:
1. ATTENTION: Open with a hook that grabs attention
2. INTEREST: Build interest by highlighting what makes this unique
3. DESIRE: Create desire by showing benefits and transformation
4. ACTION: End with a clear, compelling call-to-action""",
            
            'pas': """Use the PAS framework:
1. PROBLEM: Identify the specific pain point or problem
2. AGITATE: Amplify the pain - make them feel the problem deeply
3. SOLUTION: Present the product as the perfect solution""",
            
            'fab': """Use the FAB framework:
1. FEATURES: What the product has (specifications, components)
2. ADVANTAGES: What makes it better than alternatives
3. BENEFITS: What the customer gains (transformation, outcomes)""",
            
            '4ps': """Use the 4Ps framework:
1. PROMISE: Make a bold, specific promise about results
2. PICTURE: Paint a vivid picture of life after using the product
3. PROOF: Provide credibility (stats, testimonials, guarantees)
4. PUSH: Strong call-to-action with urgency or scarcity"""
        }
        
        # Build system prompt
        system_prompt = f"You are an expert marketing copywriter. Brand Tone: {tone}. {audience_str}"
        
        # Build user prompt
        if framework != 'none' and framework in framework_instructions:
            user_prompt = f"""Product: {product}
Goal: {goal}

{framework_instructions[framework]}

Write high-converting copy following this framework. Keep it under {max_chars} characters. Be specific, persuasive, and actionable."""
        else:
            user_prompt = f"""Product: {product}
Goal: {goal}

Write compelling, high-converting marketing copy. Keep it under {max_chars} characters. Be specific, persuasive, and actionable."""

        response = self.client.chat.completions.create(
            model="gpt-4",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.7,
            max_tokens=max_chars  # Rough token limit
        )
        
        return response.choices[0].message.content
