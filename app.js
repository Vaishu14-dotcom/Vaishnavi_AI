// VaishnaviAI - Award-Winning Premium Clinical Health Intelligence

document.addEventListener("DOMContentLoaded", () => {
    // --- Unified Scrollable Layout Routing (Scroll Spy) ---
    const scrollContainer = document.querySelector(".app-content-scroll");
    const navLinks = document.querySelectorAll(".nav-btn");
    const scrollSections = document.querySelectorAll(".scroll-section");

    if (scrollContainer && navLinks.length > 0 && scrollSections.length > 0) {
        // Intercept navigation link click for smooth scrolling inside container
        navLinks.forEach(link => {
            link.addEventListener("click", (e) => {
                e.preventDefault();
                const sectionId = link.getAttribute("data-sec");
                const targetSection = document.getElementById(sectionId);
                if (targetSection) {
                    scrollContainer.scrollTo({
                        top: targetSection.offsetTop - 20,
                        behavior: "smooth"
                    });
                    
                    navLinks.forEach(b => b.classList.remove("active"));
                    link.classList.add("active");
                }
            });
        });

        // Scroll Spy to highlight active section in sidebar
        scrollContainer.addEventListener("scroll", () => {
            let currentActiveSection = "";
            const threshold = 160;

            scrollSections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (scrollContainer.scrollTop >= (sectionTop - threshold)) {
                    currentActiveSection = section.getAttribute("id");
                }
            });

            navLinks.forEach(link => {
                link.classList.remove("active");
                if (link.getAttribute("data-sec") === currentActiveSection) {
                    link.classList.add("active");
                }
            });
        });
    }

    // Dynamic Navigation Tab helper for landing triggers
    window.switchTab = (tabId) => {
        const targetSection = document.getElementById(`${tabId}-section`);
        if (targetSection && scrollContainer) {
            scrollContainer.scrollTo({
                top: targetSection.offsetTop - 20,
                behavior: "smooth"
            });
        }
    };

    // --- Live Vitals Generator Simulation ---
    const hrVal = document.getElementById("live-hr");
    const bpVal = document.getElementById("live-bp");
    
    if (hrVal && bpVal) {
        setInterval(() => {
            // Heart rate fluctuates slightly around 70-80
            const randomHR = Math.floor(70 + Math.random() * 12);
            hrVal.textContent = randomHR;
            
            // Blood pressure fluctuates slightly around 115/75 to 120/80
            const sys = Math.floor(115 + Math.random() * 8);
            const dia = Math.floor(74 + Math.random() * 6);
            bpVal.textContent = `${sys}/${dia}`;
        }, 3000);
    }

    // --- Red Flag Emergency Warning Modal ---
    const emergencyModal = document.getElementById("emergency-modal");
    const dismissEmergencyBtn = document.getElementById("dismiss-emergency-modal");

    function showEmergencyModal() {
        if (emergencyModal) {
            emergencyModal.style.display = "flex";
        }
    }

    if (dismissEmergencyBtn) {
        dismissEmergencyBtn.addEventListener("click", () => {
            emergencyModal.style.display = "none";
        });
    }

    // --- Symptom Explainer Feature ---
    const symptomForm = document.getElementById("symptom-form");
    const symptomResults = document.getElementById("symptom-results");
    const symptomEmpty = document.querySelector("#symptoms-section .empty-state");
    const symptomLoader = document.querySelector("#symptoms-section .loading-state");
    const clearSymptomBtn = document.getElementById("clear-symptoms");

    if (symptomForm) {
        symptomForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            const symptoms = document.getElementById("symptom-text").value.trim();
            const duration = document.getElementById("symptom-duration").value.trim();
            const severity = document.getElementById("symptom-severity").value;

            if (!symptoms || !duration || !severity) return;

            symptomEmpty.style.display = "none";
            symptomResults.style.display = "none";
            symptomLoader.style.display = "flex";
            clearSymptomBtn.style.display = "none";

            try {
                const response = await fetch("/api/explain-symptoms", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ symptoms, duration, severity })
                });

                const data = await response.json();
                
                symptomLoader.style.display = "none";
                symptomResults.style.display = "block";
                clearSymptomBtn.style.display = "inline-flex";

                if (response.ok) {
                    symptomResults.innerHTML = marked.parse(data.response);
                    if (data.is_emergency) {
                        showEmergencyModal();
                    }
                } else {
                    symptomResults.innerHTML = `<p class="error-msg"><strong>Error:</strong> ${data.error || 'Failed to explain symptoms.'}</p>`;
                }
            } catch (err) {
                symptomLoader.style.display = "none";
                symptomResults.style.display = "block";
                symptomResults.innerHTML = `<p class="error-msg"><strong>Error:</strong> Could not connect to GenAI server. Please verify connections.</p>`;
            }
        });
    }

    if (clearSymptomBtn) {
        clearSymptomBtn.addEventListener("click", () => {
            symptomForm.reset();
            symptomResults.innerHTML = "";
            symptomResults.style.display = "none";
            symptomLoader.style.display = "none";
            clearSymptomBtn.style.display = "none";
            symptomEmpty.style.display = "flex";
        });
    }

    // --- Medicines Explorer Feature ---
    const medicineForm = document.getElementById("medicine-form");
    const medicineResults = document.getElementById("medicine-results");
    const medicineEmpty = document.querySelector("#medicines-section .empty-state");
    const medicineLoader = document.querySelector("#medicines-section .loading-state");
    const clearMedicinesBtn = document.getElementById("clear-medicines");
    const suggestionPills = document.querySelectorAll(".suggestion-pill");

    if (medicineForm) {
        medicineForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            
            const query = document.getElementById("medicine-query").value.trim();
            if (!query) return;

            medicineEmpty.style.display = "none";
            medicineResults.style.display = "none";
            medicineLoader.style.display = "flex";
            clearMedicinesBtn.style.display = "none";

            try {
                const response = await fetch("/api/medicine-info", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ query })
                });

                const data = await response.json();
                
                medicineLoader.style.display = "none";
                medicineResults.style.display = "block";
                clearMedicinesBtn.style.display = "inline-flex";

                if (response.ok) {
                    medicineResults.innerHTML = marked.parse(data.response);
                    if (data.is_emergency) {
                        showEmergencyModal();
                    }
                } else {
                    medicineResults.innerHTML = `<p class="error-msg"><strong>Error:</strong> ${data.error || 'Failed to check medicine.'}</p>`;
                }
            } catch (err) {
                medicineLoader.style.display = "none";
                medicineResults.style.display = "block";
                medicineResults.innerHTML = `<p class="error-msg"><strong>Error:</strong> Could not reach pharmacology parser. Please check server status.</p>`;
            }
        });
    }

    if (clearMedicinesBtn) {
        clearMedicinesBtn.addEventListener("click", () => {
            medicineForm.reset();
            medicineResults.innerHTML = "";
            medicineResults.style.display = "none";
            medicineLoader.style.display = "none";
            clearMedicinesBtn.style.display = "none";
            medicineEmpty.style.display = "flex";
        });
    }

    suggestionPills.forEach(pill => {
        pill.addEventListener("click", () => {
            const queryField = document.getElementById("medicine-query");
            if (queryField) {
                queryField.value = pill.textContent;
                medicineForm.dispatchEvent(new Event("submit"));
            }
        });
    });

    // --- Wellness Q&A Chatbot Feature ---
    const chatForm = document.getElementById("chat-form");
    const chatInput = document.getElementById("chat-input");
    const chatLog = document.getElementById("chat-log");
    const quickButtons = document.querySelectorAll(".quick-query-btn");
    
    let chatHistory = [];
    let isChatLoading = false;

    function appendChatMessage(role, text, isMarkdown = false, isDisclaimer = false) {
        if (!chatLog) return;
        const msgDiv = document.createElement("div");
        msgDiv.classList.add("chat-message", role === "user" ? "user" : "system");

        const iconDiv = document.createElement("div");
        iconDiv.classList.add("message-icon");
        iconDiv.innerHTML = role === "user" ? `<i data-lucide="user"></i>` : `<i data-lucide="heart" class="pulsing-heart logo-icon"></i>`;

        const bubbleDiv = document.createElement("div");
        bubbleDiv.classList.add("message-bubble");

        if (isMarkdown) {
            bubbleDiv.innerHTML = marked.parse(text);
        } else {
            const p = document.createElement("p");
            p.textContent = text;
            bubbleDiv.appendChild(p);
        }

        if (isDisclaimer) {
            const span = document.createElement("span");
            span.classList.add("disclaimer-mini");
            span.textContent = "Remember: I do not provide diagnostic assessments or prescribe medicines.";
            bubbleDiv.appendChild(span);
        }

        msgDiv.appendChild(iconDiv);
        msgDiv.appendChild(bubbleDiv);
        chatLog.appendChild(msgDiv);
        
        chatLog.scrollTop = chatLog.scrollHeight;
        lucide.createIcons();
    }

    function showChatTyping() {
        if (!chatLog) return;
        const msgDiv = document.createElement("div");
        msgDiv.classList.add("chat-message", "system", "typing");
        msgDiv.id = "chat-typing-indicator";

        const iconDiv = document.createElement("div");
        iconDiv.classList.add("message-icon");
        iconDiv.innerHTML = `<i data-lucide="heart" class="pulsing-heart logo-icon"></i>`;

        const bubbleDiv = document.createElement("div");
        bubbleDiv.classList.add("message-bubble");
        bubbleDiv.innerHTML = `
            <span class="spinner-dot"></span>
            <span class="spinner-dot"></span>
            <span class="spinner-dot"></span>
        `;

        msgDiv.appendChild(iconDiv);
        msgDiv.appendChild(bubbleDiv);
        chatLog.appendChild(msgDiv);
        chatLog.scrollTop = chatLog.scrollHeight;
        lucide.createIcons();
    }

    function removeChatTyping() {
        const indicator = document.getElementById("chat-typing-indicator");
        if (indicator) indicator.remove();
    }

    if (chatForm) {
        chatForm.addEventListener("submit", async (e) => {
            e.preventDefault();
            const messageText = chatInput.value.trim();
            if (!messageText || isChatLoading) return;

            chatInput.value = "";
            isChatLoading = true;

            appendChatMessage("user", messageText);
            showChatTyping();

            try {
                const response = await fetch("/api/chat", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ message: messageText, history: chatHistory })
                });

                const data = await response.json();
                
                removeChatTyping();
                isChatLoading = false;

                if (response.ok) {
                    appendChatMessage("assistant", data.response, true, true);
                    chatHistory.push({ role: "user", content: messageText });
                    chatHistory.push({ role: "assistant", content: data.response });
                    
                    if (data.is_emergency) {
                        showEmergencyModal();
                    }
                } else {
                    appendChatMessage("assistant", `Error: ${data.error || 'Failed to generate response.'}`);
                }
            } catch (err) {
                removeChatTyping();
                isChatLoading = false;
                appendChatMessage("assistant", "Error: Failed to connect to server. Check connectivity.");
            }
        });
    }

    if (quickButtons.length > 0) {
        quickButtons.forEach(btn => {
            btn.addEventListener("click", () => {
                if (chatInput) {
                    chatInput.value = btn.textContent;
                    chatForm.dispatchEvent(new Event("submit"));
                }
            });
        });
    }

    // --- Preventive Care Guide Feature ---
    const preventiveForm = document.getElementById("preventive-form");
    const preventiveResults = document.getElementById("preventive-results");
    const preventiveEmpty = document.querySelector("#preventive-section .empty-state");
    const preventiveLoader = document.querySelector("#preventive-section .loading-state");
    const printPreventiveBtn = document.getElementById("print-preventive");

    if (preventiveForm) {
        preventiveForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const ageGroup = document.getElementById("pref-age").value;
            const gender = document.getElementById("pref-gender").value;
            const activityLevel = document.getElementById("pref-activity").value;
            const healthGoals = document.getElementById("pref-goals").value.trim();
            const dietaryPref = document.getElementById("pref-diet").value.trim();

            if (!ageGroup || !gender || !activityLevel || !healthGoals || !dietaryPref) return;

            preventiveEmpty.style.display = "none";
            preventiveResults.style.display = "none";
            preventiveLoader.style.display = "flex";
            printPreventiveBtn.style.display = "none";

            try {
                const response = await fetch("/api/preventive-care", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ ageGroup, gender, activityLevel, healthGoals, dietaryPref })
                });

                const data = await response.json();
                
                preventiveLoader.style.display = "none";
                preventiveResults.style.display = "block";
                printPreventiveBtn.style.display = "inline-flex";

                if (response.ok) {
                    preventiveResults.innerHTML = marked.parse(data.response);
                } else {
                    preventiveResults.innerHTML = `<p class="error-msg"><strong>Error:</strong> ${data.error || 'Failed to generate preventive guidelines.'}</p>`;
                }
            } catch (err) {
                preventiveLoader.style.display = "none";
                preventiveResults.style.display = "block";
                preventiveResults.innerHTML = `<p class="error-msg"><strong>Error:</strong> Could not retrieve wellness parameters. Check connections.</p>`;
            }
        });
    }

    if (printPreventiveBtn) {
        printPreventiveBtn.addEventListener("click", () => {
            const printContent = preventiveResults.innerHTML;
            
            const printWindow = window.open("", "_blank");
            printWindow.document.write(`
                <html>
                <head>
                    <title>VaishnaviAI Preventive Guide</title>
                    <style>
                        body { font-family: sans-serif; padding: 40px; color: #111; line-height: 1.6; }
                        h1, h2, h3 { color: #059669; font-family: inherit; }
                        h2 { border-bottom: 2px solid #059669; padding-bottom: 5px; }
                        blockquote { border-left: 4px solid #10b981; padding-left: 15px; font-style: italic; background-color: #f0fdf4; margin: 15px 0; padding-top: 5px; padding-bottom: 5px; }
                        .disclaimer { color: #991b1b; font-weight: bold; background-color: #fef2f2; padding: 15px; border: 1px solid #fca5a5; border-radius: 6px; }
                    </style>
                </head>
                <body>
                    <div class="disclaimer">CRITICAL DISCLAIMER: This is a GenAI-generated general wellness guide. Consult your doctor before executing dietary or exercise changes.</div>
                    ${printContent}
                </body>
                </html>
            `);
            printWindow.document.close();
            printWindow.print();
        });
    }

    // --- Interactive Health Quiz Feature ---
    const quizSetup = document.getElementById("quiz-setup");
    const quizPlay = document.getElementById("quiz-play");
    const quizSummary = document.getElementById("quiz-summary");
    const quizLoading = document.getElementById("quiz-loading");
    
    const startQuizBtn = document.getElementById("start-quiz-btn");
    const restartQuizBtn = document.getElementById("restart-quiz-btn");
    const nextQuestionBtn = document.getElementById("next-question-btn");
    
    const topicCards = document.querySelectorAll(".topic-card");
    const quizQuestionText = document.getElementById("quiz-question-text");
    const quizOptionsList = document.getElementById("quiz-options-list");
    const quizFeedbackBox = document.getElementById("quiz-feedback-box");
    const feedbackTitle = document.getElementById("feedback-title");
    const feedbackExplanation = document.getElementById("feedback-explanation");
    const feedbackIcon = document.getElementById("feedback-icon");
    const feedbackIndicator = document.querySelector(".feedback-indicator");
    
    const questionTracker = document.getElementById("question-tracker");
    const scoreTracker = document.getElementById("score-tracker");
    const progressFill = document.getElementById("quiz-progress-fill");
    
    const finalScoreText = document.getElementById("final-score-text");
    const quizLoadingTopic = document.getElementById("quiz-loading-topic");

    let activeTopic = "Nutrition & Cardiovascular Health";
    let quizQuestions = [];
    let currentQuestionIndex = 0;
    let quizScore = 0;

    topicCards.forEach(card => {
        card.addEventListener("click", () => {
            topicCards.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            activeTopic = card.getAttribute("data-topic");
        });
    });

    if (startQuizBtn) {
        startQuizBtn.addEventListener("click", async () => {
            quizSetup.style.display = "none";
            quizLoadingTopic.textContent = activeTopic;
            quizLoading.style.display = "flex";

            try {
                const response = await fetch("/api/generate-quiz", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ topic: activeTopic })
                });

                const data = await response.json();
                quizLoading.style.display = "none";

                if (response.ok && data.quiz && data.quiz.length > 0) {
                    quizQuestions = data.quiz;
                    currentQuestionIndex = 0;
                    quizScore = 0;
                    quizPlay.style.display = "block";
                    loadQuestion();
                } else {
                    alert("Failed to compile quiz questions. Restoring setup.");
                    quizSetup.style.display = "block";
                }
            } catch (err) {
                quizLoading.style.display = "none";
                quizSetup.style.display = "block";
                alert("Connection failed while compiling quiz.");
            }
        });
    }

    function loadQuestion() {
        quizOptionsList.innerHTML = "";
        quizFeedbackBox.style.display = "none";

        const q = quizQuestions[currentQuestionIndex];
        quizQuestionText.textContent = q.question;

        const percent = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
        progressFill.style.width = `${percent}%`;

        questionTracker.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
        scoreTracker.textContent = `Score: ${quizScore}/${quizQuestions.length}`;

        q.options.forEach((opt, idx) => {
            const btn = document.createElement("button");
            btn.classList.add("option-btn");
            btn.textContent = opt;
            btn.addEventListener("click", () => handleOptionSelection(idx));
            quizOptionsList.appendChild(btn);
        });
    }

    function handleOptionSelection(selectedIdx) {
        const q = quizQuestions[currentQuestionIndex];
        const correctIdx = q.answer_index;
        const optionButtons = quizOptionsList.querySelectorAll(".option-btn");

        optionButtons.forEach(btn => btn.disabled = true);

        if (selectedIdx === correctIdx) {
            optionButtons[selectedIdx].classList.add("correct");
            quizScore++;
            feedbackTitle.textContent = "Correct!";
            feedbackIndicator.className = "feedback-indicator correct-state";
            feedbackIcon.setAttribute("data-lucide", "check-circle-2");
        } else {
            optionButtons[selectedIdx].classList.add("incorrect");
            optionButtons[correctIdx].classList.add("correct");
            feedbackTitle.textContent = "Incorrect";
            feedbackIndicator.className = "feedback-indicator incorrect-state";
            feedbackIcon.setAttribute("data-lucide", "alert-octagon");
        }

        scoreTracker.textContent = `Score: ${quizScore}/${quizQuestions.length}`;
        feedbackExplanation.textContent = q.explanation;
        quizFeedbackBox.style.display = "block";
        
        lucide.createIcons();
    }

    if (nextQuestionBtn) {
        nextQuestionBtn.addEventListener("click", () => {
            currentQuestionIndex++;
            if (currentQuestionIndex < quizQuestions.length) {
                loadQuestion();
            } else {
                quizPlay.style.display = "none";
                quizSummary.style.display = "flex";
                finalScoreText.textContent = `${quizScore}/${quizQuestions.length}`;
            }
        });
    }

    if (restartQuizBtn) {
        restartQuizBtn.addEventListener("click", () => {
            quizSummary.style.display = "none";
            quizSetup.style.display = "block";
        });
    }

    // --- Realist Medical Backdrop Render Engine (ECG, Vitals, Holograms, X-Rays) ---
    const codeCanvas = document.getElementById("living-code-canvas");
    if (codeCanvas) {
        const ctx = codeCanvas.getContext("2d");
        
        function resizeCodeCanvas() {
            codeCanvas.width = window.innerWidth;
            codeCanvas.height = window.innerHeight;
        }
        resizeCodeCanvas();
        window.addEventListener("resize", resizeCodeCanvas);

        // Vitals Streams
        const vitalsData = [
            "HR: 74 bpm (Stable)",
            "BP: 118/76 mmHg (Optimal)",
            "SpO2: 99% (Normative)",
            "Temp: 98.4 F (Stable)",
            "Resp: 16 bpm (Optimal)",
            "Glucose: 92 mg/dL",
            "SYS: NORMAL",
            "DIA: REGULATED",
            "Cholesterol: 180 (Good)",
            "ECG Rhythm: Sinus",
            "VaishnaviAI main: active",
            "AI confidence: 99.4%"
        ];

        // Particles System (Vitals, ECG sweeps, and Floating Medical Icons)
        const particles = [];
        const particleCount = 22;

        for (let i = 0; i < particleCount; i++) {
            particles.push({
                x: Math.random() * codeCanvas.width,
                y: Math.random() * codeCanvas.height + codeCanvas.height,
                type: i % 4 === 0 ? "ecg" : (i % 4 === 1 ? "vitals" : (i % 4 === 2 ? "cross" : "ring")),
                speed: 0.5 + Math.random() * 0.8,
                scale: 0.6 + Math.random() * 0.8,
                alpha: 0.05 + Math.random() * 0.15,
                vitalIndex: Math.floor(Math.random() * vitalsData.length),
                angle: Math.random() * Math.PI * 2,
                angleSpeed: 0.002 + Math.random() * 0.005,
                // ECG specific line coordinate buffers
                ecgX: 0,
                ecgPoints: []
            });
        }

        // Generate an ECG heartbeat waves segment
        function getECGValue(x) {
            // standard ECG waveform: flat line, minor P wave, sharp Q-R-S peak, T wave
            const period = 120;
            const cycleX = x % period;
            
            if (cycleX > 20 && cycleX <= 30) {
                // P Wave
                return -Math.sin((cycleX - 20) * Math.PI / 10) * 4;
            } else if (cycleX > 32 && cycleX <= 35) {
                // Q Dip
                return 3;
            } else if (cycleX > 35 && cycleX <= 40) {
                // R Peak (sharp spike)
                return -28 * Math.sin((cycleX - 35) * Math.PI / 5);
            } else if (cycleX > 40 && cycleX <= 43) {
                // S Dip
                return 6;
            } else if (cycleX > 50 && cycleX <= 65) {
                // T Wave
                return -6 * Math.sin((cycleX - 50) * Math.PI / 15);
            }
            return 0;
        }

        function drawMedicalBackdrop() {
            // Clears screen with transparent background
            ctx.clearRect(0, 0, codeCanvas.width, codeCanvas.height);
            
            particles.forEach((p, idx) => {
                ctx.save();
                
                // Color alternates medical emerald green and cyan/blue
                const colorHex = idx % 2 === 0 ? "16, 185, 129" : "8, 145, 178";
                ctx.fillStyle = `rgba(${colorHex}, ${p.alpha})`;
                ctx.strokeStyle = `rgba(${colorHex}, ${p.alpha})`;
                ctx.lineWidth = 1.5;

                if (p.type === "vitals") {
                    // Floating Vitals text
                    ctx.font = `${Math.floor(12 * p.scale)}px 'Courier New', monospace`;
                    ctx.fillText(vitalsData[p.vitalIndex], p.x, p.y);
                } 
                else if (p.type === "cross") {
                    // Floating Medical Cross Icon (+)
                    ctx.translate(p.x, p.y);
                    ctx.rotate(p.angle);
                    const size = 18 * p.scale;
                    
                    ctx.beginPath();
                    // Draw a clean medical cross outline
                    ctx.rect(-size/6, -size/2, size/3, size);
                    ctx.rect(-size/2, -size/6, size, size/3);
                    ctx.fill();
                } 
                else if (p.type === "ring") {
                    // Pulsing X-Ray Circular Scan rings
                    ctx.beginPath();
                    const radius = 24 * p.scale * (1 + Math.sin(p.angle));
                    ctx.arc(p.x, p.y, radius, 0, Math.PI * 2);
                    ctx.stroke();
                    
                    // Center dot
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                    ctx.fill();
                } 
                else if (p.type === "ecg") {
                    // Draw a segment of live ECG waves floating across
                    ctx.beginPath();
                    const width = 160 * p.scale;
                    
                    for (let lx = 0; lx < width; lx += 2) {
                        const ly = getECGValue(lx + p.angle * 10) * p.scale;
                        if (lx === 0) {
                            ctx.moveTo(p.x + lx, p.y + ly);
                        } else {
                            ctx.lineTo(p.x + lx, p.y + ly);
                        }
                    }
                    ctx.stroke();
                }

                ctx.restore();

                // Move particles upward slowly
                p.y -= p.speed;
                p.angle += p.angleSpeed;

                // Reset particle to bottom when it leaves viewport
                if (p.y < -100) {
                    p.y = codeCanvas.height + 50;
                    p.x = Math.random() * codeCanvas.width;
                    p.vitalIndex = Math.floor(Math.random() * vitalsData.length);
                    p.speed = 0.5 + Math.random() * 0.8;
                }
            });

            requestAnimationFrame(drawMedicalBackdrop);
        }
        
        drawMedicalBackdrop();
    }
});
