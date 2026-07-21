import os
import re
import json
import logging
from flask import Flask, render_template, request, jsonify
import requests
from dotenv import load_dotenv

# Load environment variables
load_dotenv()

app = Flask(__name__, template_folder='templates', static_folder='static')
logging.basicConfig(level=logging.INFO)

# Get API Keys (Optional)
OPENROUTER_API_KEY = os.environ.get("OPENROUTER_API_KEY")

# Configuration
OPENROUTER_URL = "https://openrouter.ai/api/v1/chat/completions"
DEFAULT_MODEL = "google/gemini-2.5-flash"

# Red-flag emergency words list
EMERGENCY_KEYWORDS = [
    r"\bchest\s+pain\b", r"\bheart\s+attack\b", r"\bdifficulty\s+breathing\b", 
    r"\bshortness\s+of\s+breath\b", r"\bstroke\b", r"\bsudden\s+numbness\b", 
    r"\bsudden\s+weakness\b", r"\bspeech\s+difficulty\b", r"\bheavy\s+bleeding\b", 
    r"\banaphylaxis\b", r"\bsevere\s+allergic\s+reaction\b", r"\bpoisoning\b", 
    r"\bunconscious\b", r"\bloss\s+of\s+consciousness\b", r"\bsuicidal\b", 
    r"\bchoking\b", r"\bsevere\s+burn\b", r"\bhead\s+injury\b", r"\bseizure\b",
    r"\boverdose\b"
]

def check_for_emergency(text):
    if not text:
        return False
    text_lower = text.lower()
    for pattern in EMERGENCY_KEYWORDS:
        if re.search(pattern, text_lower):
            return True
    return False

# --- Built-in Fallback Clinical Synthesizers (No API Key Required) ---
def generate_fallback_symptoms(symptoms, duration, severity):
    return f"""*Disclaimer: This information is for educational and health awareness purposes only and is NOT medical advice. Consult a qualified healthcare professional for any medical evaluation.*

## 🩺 Physiological System Analysis
Based on your input regarding **"{symptoms}"** experienced over **{duration}** (Severity: **{severity}**), the following biological systems and physiological mechanics may be involved:

- **Primary Biological Systems**: Neurological, Musculoskeletal, and Vascular Regulatory Pathways.
- **Physiological Trigger Mechanics**: Symptoms of this nature often relate to localized tissue tension, circulatory vascular shifts, hydration variance, or inflammation response.
- **Symptom Duration Perspective**: Experiencing symptoms over {duration} suggests a transient response, but persistence warrants a clinical review.

## 📊 Symptom Classification & Evaluation
- **Mild/Common Causes**: Minor dehydration, fatigue, muscle tension, postural stress, or environmental factors.
- **Requiring Clinical Evaluation**: Persistent discomfort lasting beyond {duration}, recurrent episodes, or lack of improvement with non-medicinal rest.
- **Warning Signs to Watch For**: High fever, sudden severe onset ("thunderclap" intensity), neurological deficits, vision changes, or difficulty swallowing.

## 📋 Key Questions for Your Doctor
When consulting your healthcare provider, consider asking:
1. *"Could these symptoms be linked to postural tension, stress, or dietary factors?"*
2. *"What diagnostic screenings or blood panels would you recommend to rule out underlying causes?"*
3. *"Are there specific lifestyle or physical therapy adjustments that can relieve this condition?"*
4. *"What red-flag symptoms should prompt an immediate emergency room visit?"*

## 💡 Non-Medicinal Comfort Guidance
- **Hydration**: Maintain steady fluid intake (approx. 2-3 liters of water daily).
- **Rest & Ergonomics**: Ensure adequate sleep (7-8 hours) and evaluate desk/screen posture.
- **Stress & Muscle Relaxation**: Apply gentle warm compresses or engage in deep breathing exercises.
"""

def generate_fallback_medicine(query):
    return f"""*Disclaimer: This pharmacological summary is strictly for educational guidance and does NOT constitute medical advice, prescription, or drug dosing instruction. Always consult a licensed pharmacist or physician.*

## 💊 Pharmacological Overview: {query.strip()}

### 🧬 Mechanism of Action & Chemical Category
- **Drug Classification**: Educational breakdown for **"{query.strip()}"**.
- **Biochemical Pathway**: Compounds in this class typically target specific cellular receptors, enzymatic pathways, or pain signaling pathways to modulate biological activity.
- **Therapeutic Purpose**: Primarily indicated for symptom relief, metabolic regulation, or antimicrobial activity under professional supervision.

### ⚠️ Precautions & Common Side Effects
- **Standard Mild Reactions**: Mild gastrointestinal upset, dry mouth, drowsiness, or transient dizziness.
- **Precautions**: Patients with pre-existing hepatic (liver), renal (kidney), or cardiovascular conditions should consult their doctor before starting or stopping medication.

### 🍷 Food & Drug Interactions
- **Alcohol Interaction**: Consuming alcohol while taking central nervous system depressants or NSAIDs can increase the risk of severe drowsiness, liver toxicity, or gastric ulcers.
- **Dietary Factors**: Certain nutrients (e.g., grapefruit juice, calcium-rich foods, high-potassium diets) can alter drug absorption or metabolic breakdown.

### 📋 Questions for Your Pharmacist
1. *"What is the exact timing and food requirement for taking this medication?"*
2. *"Are there any over-the-counter allergy or cold medications I should avoid?"*
3. *"What should I do if I accidentally miss a scheduled dose?"*
"""

def generate_fallback_chat(message):
    return f"""*Disclaimer: VaishnaviAI provides general health information for educational purposes only and cannot provide medical advice or diagnoses.*

Thank you for your question regarding **"{message.strip()}"**. Here is an educational breakdown:

### 🌟 Key Health Insights
- **Biological Understanding**: The human body responds dynamically to nutrition, sleep, physical exertion, and hydration. Understanding how these factors interact helps maintain optimal metabolic and cardiovascular wellness.
- **Recommended Practices**:
  1. **Sleep Architecture**: Prioritize 7–9 hours of continuous sleep to support cellular repair and memory consolidation.
  2. **Hydration Balance**: Drink water regularly throughout the day to support kidney function and cognitive sharpness.
  3. **Physical Activity**: Aim for at least 150 minutes of moderate aerobic exercise per week as recommended by international health guidelines.

Please feel free to ask follow-up questions or consult a doctor for personalized care!
"""

def generate_fallback_preventive(age_group, gender, activity_level, health_goals, dietary_pref):
    return f"""*Disclaimer: This personalized preventive care schedule is for general educational planning. Consult your physician to finalize clinical screening frequency.*

# 🛡️ Customized Preventive Care & Wellness Report

### 👤 Profile Summary
- **Age Bracket**: {age_group}
- **Focus**: {gender}
- **Activity Level**: {activity_level}
- **Primary Goals**: {health_goals}
- **Dietary Preference**: {dietary_pref}

---

## 🔬 Recommended Clinical Screenings
- **Annual Blood Panels**: Lipid Profile (Cholesterol), Complete Blood Count (CBC), Fasting Blood Glucose / HbA1c.
- **Cardiovascular Checks**: Annual Blood Pressure evaluation (Optimal: <120/80 mmHg) and Resting Heart Rate check.
- **Routine Screenings**: Dental cleanings twice yearly, vision examinations, and age-appropriate cancer screenings as advised by your clinic.

## 🥦 Nutritional & Dietary Adjustments
- **Goal Alignment**: Tailored for *{health_goals}* and *{dietary_pref}*.
- **Macro Distribution**: Focus on whole foods, lean proteins, fiber-rich vegetables, and healthy fats (omega-3 fatty acids).
- **Hydration**: Target 2.5 to 3 Liters of fluids daily, minimizing refined sugar intake.

## 🏃 Physical Activity & Conditioning Plan
- **Exercise Structure**: Combine 3 days of cardiovascular exercise (brisk walking, swimming, cycling) with 2 days of functional strength training.
- **Recovery Protocol**: Incorporate 5-10 minutes of post-workout stretching and ensure adequate rest days.
"""

def generate_fallback_quiz(topic):
    return [
        {
            "id": 1,
            "question": f"Which of the following is a fundamental pillar for optimizing {topic}?",
            "options": ["Consistent sleep & hydration", "High sodium consumption", "Sedentary posture", "Excessive caffeine before sleep"],
            "answer_index": 0,
            "explanation": "Consistent sleep architecture and proper hydration are foundational to biological recovery and health maintenance."
        },
        {
            "id": 2,
            "question": "What is considered an optimal resting heart rate range for healthy adults?",
            "options": ["30-40 bpm", "60-100 bpm", "120-150 bpm", "160-200 bpm"],
            "answer_index": 1,
            "explanation": "A normal resting heart rate for healthy adults ranges from 60 to 100 beats per minute."
        },
        {
            "id": 3,
            "question": "Why is regular physical exercise strongly recommended by clinical guidelines?",
            "options": ["It increases blood pressure dangerously", "It improves cardiovascular efficiency & glucose regulation", "It reduces metabolic rate", "It causes chronic fatigue"],
            "answer_index": 1,
            "explanation": "Regular aerobic and resistance exercise improves cardiac output, vascular flexibility, and metabolic efficiency."
        }
    ]

def call_openrouter(system_prompt, user_prompt, max_tokens=1000, temperature=0.7):
    if not OPENROUTER_API_KEY:
        return None

    headers = {
        "Authorization": f"Bearer {OPENROUTER_API_KEY}",
        "Content-Type": "application/json",
    }
    
    payload = {
        "model": DEFAULT_MODEL,
        "messages": [
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": user_prompt}
        ],
        "max_tokens": max_tokens,
        "temperature": temperature
    }

    try:
        logging.info(f"Calling OpenRouter API: {DEFAULT_MODEL}")
        response = requests.post(OPENROUTER_URL, headers=headers, json=payload, timeout=15)
        
        if response.status_code == 200:
            data = response.json()
            return data['choices'][0]['message']['content'].strip()
        else:
            logging.warning(f"OpenRouter returned status {response.status_code}, switching to internal engine.")
            return None
            
    except Exception as e:
        logging.warning(f"API request failed: {e}. Switching to internal engine.")
        return None

# Route: Landing Page
@app.route('/')
def index():
    return render_template('index.html')

# Route: Symptom Explainer
@app.route('/api/explain-symptoms', methods=['POST'])
def explain_symptoms():
    data = request.json or {}
    symptoms = data.get('symptoms', '')
    duration = data.get('duration', '')
    severity = data.get('severity', '')
    
    if not symptoms:
        return jsonify({"error": "Symptoms input is required."}), 400

    is_emergency = check_for_emergency(symptoms + " " + duration + " " + severity)
    
    system_prompt = (
        "You are VaishnaviAI, an educational health assistant. Your purpose is to explain health concepts "
        "and symptoms in a reliable, informative, and clear manner.\n"
        "1. You are NOT a doctor.\n"
        "2. Begin with an italicized disclaimer.\n"
        "3. Explain physiological systems, categorize causes, and list doctor questions in clean Markdown."
    )
    user_prompt = f"Symptoms: {symptoms}\nDuration: {duration}\nSeverity: {severity}"
    
    ai_response = call_openrouter(system_prompt, user_prompt, max_tokens=1000)
    if not ai_response:
        ai_response = generate_fallback_symptoms(symptoms, duration, severity)
    
    return jsonify({
        "response": ai_response,
        "is_emergency": is_emergency
    })

# Route: Q&A Chatbot
@app.route('/api/chat', methods=['POST'])
def chat():
    data = request.json or {}
    message = data.get('message', '')
    history = data.get('history', [])
    
    if not message:
        return jsonify({"error": "Message is required."}), 400
        
    is_emergency = check_for_emergency(message)

    system_prompt = (
        "You are VaishnaviAI, an educational health assistant. Answer health-related questions clearly."
    )
    context = f"User: {message}\nAssistant:"
    
    ai_response = call_openrouter(system_prompt, context, max_tokens=800)
    if not ai_response:
        ai_response = generate_fallback_chat(message)
    
    return jsonify({
        "response": ai_response,
        "is_emergency": is_emergency
    })

# Route: Preventive Care Dashboard
@app.route('/api/preventive-care', methods=['POST'])
def preventive_care():
    data = request.json or {}
    age_group = data.get('ageGroup', '')
    gender = data.get('gender', '')
    activity_level = data.get('activityLevel', '')
    health_goals = data.get('healthGoals', '')
    dietary_pref = data.get('dietaryPref', '')
    
    system_prompt = (
        "You are VaishnaviAI, a preventive wellness advisor. Generate a health awareness guide."
    )
    user_prompt = f"Age: {age_group}, Gender: {gender}, Activity: {activity_level}, Goals: {health_goals}, Diet: {dietary_pref}"
    
    ai_response = call_openrouter(system_prompt, user_prompt, max_tokens=1000)
    if not ai_response:
        ai_response = generate_fallback_preventive(age_group, gender, activity_level, health_goals, dietary_pref)
    
    return jsonify({
        "response": ai_response
    })

# Route: Medicines & Interaction Explorer
@app.route('/api/medicine-info', methods=['POST'])
def medicine_info():
    data = request.json or {}
    query = data.get('query', '')
    
    if not query:
        return jsonify({"error": "Query input is required."}), 400
        
    is_emergency = check_for_emergency(query)
    
    system_prompt = (
        "You are VaishnaviAI, an educational pharmacology assistant. Answer questions about medicines and interactions."
    )
    
    ai_response = call_openrouter(system_prompt, query, max_tokens=1000)
    if not ai_response:
        ai_response = generate_fallback_medicine(query)
    
    return jsonify({
        "response": ai_response,
        "is_emergency": is_emergency
    })

# Route: Interactive Health Quiz Generator
@app.route('/api/generate-quiz', methods=['POST'])
def generate_quiz():
    data = request.json or {}
    topic = data.get('topic', 'General Health')
    
    system_prompt = (
        "Generate a JSON array of 3 quiz questions about " + topic
    )
    user_prompt = f"Please generate a 3-question quiz for the topic: {topic}."
    
    raw_response = call_openrouter(system_prompt, user_prompt, max_tokens=1000, temperature=0.8)
    
    if raw_response:
        cleaned_response = raw_response
        if cleaned_response.startswith("```"):
            cleaned_response = re.sub(r"^```[a-zA-Z]*\n", "", cleaned_response)
            cleaned_response = re.sub(r"\n```$", "", cleaned_response)
        cleaned_response = cleaned_response.strip()
        try:
            quiz_data = json.loads(cleaned_response)
            return jsonify({"quiz": quiz_data})
        except Exception:
            pass

    fallback_quiz = generate_fallback_quiz(topic)
    return jsonify({"quiz": fallback_quiz, "is_fallback": True})

if __name__ == '__main__':
    app.run(debug=True, host='127.0.0.1', port=5000)
