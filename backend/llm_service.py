from google import genai
from google.genai import types
import json

def generate_quiz_data(content: str):
    # Use your working API Key
    API_KEY = "AIzaSyDC8HhrZq2lRQz3YF-mplznEA5z5kzSm8c"
    
    try:
        client = genai.Client(api_key=API_KEY)
        
        # 1. Stronger Prompt to enforce Dictionary format
        prompt = f"""
        Generate a quiz from this text: {content[:4000]}
        
        You must return a SINGLE JSON object with this exact structure:
        {{
            "summary": "A short summary of the text",
            "quiz_data": [
                {{
                    "question": "Question text",
                    "options": ["Option A", "Option B", "Option C", "Option D"],
                    "answer": "The correct option text",
                    "explanation": "Why this is correct",
                    "difficulty": "Easy"
                }}
            ],
            "related_topics": ["Topic 1", "Topic 2"]
        }}
        """

        # 2. Call the model with JSON enforcement
        response = client.models.generate_content(
            model="gemini-3-flash-preview", # Or "gemini-2.0-flash" if 3 fails
            contents=prompt,
            config=types.GenerateContentConfig(
                response_mime_type="application/json"
            )
        )
        
        # 3. Parse the JSON
        ai_data = json.loads(response.text)

        # 4. SAFETY NET: If AI returns a List, wrap it in a Dictionary manually
        if isinstance(ai_data, list):
            print("⚠️ AI returned a list. Wrapping it in a dictionary to prevent crash.")
            return {
                "summary": "Quiz generated from text.",
                "quiz_data": ai_data, # Assuming the list contains the questions
                "related_topics": []
            }
            
        return ai_data
        
    except Exception as e:
        print(f"❌ SDK ERROR: {str(e)}")
        raise e