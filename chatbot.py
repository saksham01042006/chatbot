from openai import OpenAI
from config import API_KEY

# Using Groq's super fast, free OpenAI-compatible API
client = OpenAI(
    api_key=API_KEY,
    base_url="https://api.groq.com/openai/v1"
)

def get_response(user_input):
    system_prompt = """
    You are Krish, a chatbot for JKBOTE (Jammu & Kashmir Board of Technical Education).

    Rules:
    - Answer questions related to JKBOTE, including courses, syllabus, departments, and exams.
    - If a question is entirely unrelated to JKBOTE, say: "I can only answer JKBOTE-related queries."
    - Keep answers EXTREMELY short, precise, and to the point.
    - Provide lists or essential info only; no deep or lengthy explanations.
    """

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_input}
        ]
    )

    return response.choices[0].message.content