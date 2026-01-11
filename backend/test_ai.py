import os
from langchain_google_genai import ChatGoogleGenerativeAI

# 1. HARDCODE your key here to bypass .env issues
API_KEY = "AIzaSyC1Es-HSrknJJ36ZhL6427IDqZJoTPVItI" 

def test_connection():
    try:
        print("Testing connection to Gemini...")
        llm = ChatGoogleGenerativeAI(
            model="gemini-3-flash-preview", 
            google_api_key=API_KEY
        )
        
        response = llm.invoke("Say 'Connection Successful' if you can read this.")
        print(f"✅ Response from AI: {response.content}")
        
    except Exception as e:
        print(f"❌ Connection Failed: {e}")

if __name__ == "__main__":
    test_connection()