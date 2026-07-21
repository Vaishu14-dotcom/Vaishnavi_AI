# Vaishnavi_AI
🩺 VaishnaviAI - Clinical Health Intelligence & GenAI Triage Dashboard
Award-Winning Dynamic Web Application powered by Generative AI (Gemini 2.5 Flash)
Delivering evidence-based symptom explanations, pharmacology & drug interaction analysis, personalized preventive care planning, and interactive health awareness.

📋 Overview
VaishnaviAI is a state-of-the-art, dynamic health information assistant built to bridge the gap between complex clinical terminology and individual health awareness. Powered by Generative AI, the platform provides real-time, interactive insights into biological symptoms, pharmaceutical mechanisms, preventive screening schedules, and cardiovascular wellness.

Designed with a sterile, hospital-grade white-and-green visual aesthetic, live vitals telemetry monitors, and an animated HTML5 medical canvas (rendering active ECG sinus waves, sonar X-ray sweeps, and physiological data streams), VaishnaviAI offers an immersive and authoritative healthcare workspace.

✨ Core Features
1. 🔬 Generative AI Symptom Explainer
Multi-Factor Input: Evaluates user-submitted symptoms, duration, and severity indicators.
Structured Clinical Insights: Outputs potential anatomical systems involved, risk categories, and specific questions to ask primary care physicians.
2. 💊 Medicines & Drug Safety Explorer
Pharmacological Profiles: Queries chemical mechanisms of action, standard usage guidelines, side effects, and precautions.
Drug & Food Interaction Checker: Analyzes potential contraindications between multiple medications or specific dietary items (e.g., alcohol, grapefruit juice).
3. 💬 Wellness Q&A Chatbot
Conversational AI Assistant: Real-time streaming assistant answering general questions on sleep architecture, nutrition, exercise physiology, and bodily mechanics.
Context-Aware Memory: Retains discussion trajectory for follow-up inquiries.
4. 🛡️ Personalized Preventive Care Suggestor
Demographic Tailoring: Generates custom preventive health guidelines based on age bracket, biological sex/gender focus, activity level, and dietary goals.
Printable Guideline Reports: Built-in printing engine to export reports for doctor consultations.
5. 🏆 Interactive Dynamic Health Quiz
Topic-Based Generation: Creates real-time multi-choice quizzes across 4 major health domains:
Nutrition & Cardiovascular Health
Sleep Hygiene & Stress Management
Physical Fitness & Exercise Physiology
Vaccination & Clinical Screenings
Instant Feedback & Scoring: Explains answers dynamically upon selection with final score summaries.
6. 🚨 Red-Flag Emergency Safety Filter
Automated Triage Scanner: Scans incoming inputs for life-threatening keywords (e.g., severe chest pain, stroke indicators, acute shortness of breath, anaphylaxis).
Emergency Modal Override: Instantly displays an unmissable red alert modal instructing the user to immediately call emergency medical services (e.g., 911).
🎨 UI/UX Design System
Hospital-Tech Color Palette: Clean white (#ffffff) and slate-50 (#f1f5f9) base with bold deep forest-green headings (#064e3b), charcoal text (#0f172a), and emerald accents (#10b981).
Unified Scrollable Dashboard: Single-page scrollable architecture with smooth-scrolling sidebar anchors and active viewport Scroll Spy tracking.
Live Vitals Telemetry: Dynamic JavaScript monitors simulating real-time fluctuations for Heart Rate (BPM), Blood Pressure (mmHg), Body Temperature (°F), and SpO2 (%).
Living Medical Canvas: HTML5 canvas rendering moving ECG cardiac sinus waves, updating blood pressure data lines, and floating holographic medical icons.
Photorealistic 8K Panning Backdrop: Slow 38s looping Ken Burns panning background displaying liquid glass waves and volumetric light rays.
🛠️ Technology Stack
Backend Framework: Python 3.12, Flask Server
Generative AI Engine: OpenRouter API (google/gemini-2.5-flash)
Frontend Architecture: HTML5, Vanilla CSS3 (Design Tokens & Glassmorphic Utilities), Modern JavaScript (ES6+ Canvas Renderer)
UI Assets: Lucide Icons, Marked.js (Markdown Engine), Google Fonts (Outfit & Inter)
🚀 Installation & Local Setup
Prerequisites
Python 3.10+ installed on your system.
No API keys or paid accounts required! (The app features a built-in clinical knowledge synthesizer).
Step 1: Clone or Copy Repository
bash

git clone https://github.com/your-username/VaishnaviAI.git
cd VaishnaviAI
Step 2: (Optional) Set OpenRouter API Key
This step is optional. If an API key is provided, the app uses google/gemini-2.5-flash. If no key is set, the application automatically uses its built-in internal knowledge synthesizer!

Windows PowerShell (Optional):

powershell

$env:OPENROUTER_API_KEY="your_optional_api_key"
Linux / macOS Bash (Optional):

powershell

export OPENROUTER_API_KEY="your_optional_api_key"
Step 3: Install Dependencies
bash

pip install flask requests markdown
Step 4: Run Flask Server
bash

python app.py
Step 5: Open in Browser
Navigate to http://127.0.0.1:5000 in your web browser.

📡 API Reference
Endpoint	Method	Payload	Description
/api/explain-symptoms	POST	{ symptoms, duration, severity }	Analyzes symptoms and returns structured markdown explanations and emergency flags.
/api/medicine-info	POST	{ query }	Fetches pharmacological data, mechanisms, interactions, and precautions.
/api/chat	POST	{ message, history }	Handles multi-turn wellness Q&A messages.
/api/preventive-care	POST	{ ageGroup, gender, activityLevel, healthGoals, dietaryPref }	Compiles personalized preventive checkup schedules.
/api/generate-quiz	POST	{ topic }	Generates a 3-question interactive health quiz with explanations.
⚖️ Important Medical Disclaimer
CRITICAL DISCLAIMER: VaishnaviAI is an AI-powered educational resource designed strictly for general health awareness, symptom terminology explanation, and wellness planning. It is NOT a replacement for professional clinical diagnosis, medical advice, or treatment. In case of a medical emergency, do not rely on this software—contact your local emergency medical service (e.g., 911) or visit the nearest hospital emergency room immediately. Always consult a qualified healthcare provider regarding any medical condition or prescription regimen.

📄 License
Distributed under the MIT License. See LICENSE for details.
