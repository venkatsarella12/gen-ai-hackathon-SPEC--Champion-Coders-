// DOM Elements
const startBtn = document.getElementById('startBtn');
const learnMoreBtn = document.getElementById('learnMoreBtn');
const uploadBox = document.getElementById('uploadBox');
const fileInput = document.getElementById('fileInput');
const reportText = document.getElementById('reportText');
const analyzeBtn = document.getElementById('analyzeBtn');
const processingSection = document.getElementById('processingSection');
const resultSection = document.getElementById('resultSection');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const copyResult = document.getElementById('copyResult');
const printResult = document.getElementById('printResult');
const contactForm = document.getElementById('contactForm');

// Auth elements
const authLink = document.getElementById('authLink');
const authModal = document.getElementById('authModal');
const closeAuthModal = document.getElementById('closeAuthModal');
const signInTab = document.getElementById('signInTab');
const signUpTab = document.getElementById('signUpTab');
const authForm = document.getElementById('authForm');
const confirmPasswordGroup = document.getElementById('confirmPasswordGroup');
const nameGroup = document.getElementById('nameGroup');
const authSubmitBtn = document.getElementById('authSubmitBtn');
const authModalTitle = document.getElementById('authModalTitle');
const forgotPasswordBtn = document.getElementById('forgotPasswordBtn');
const authNav = document.getElementById('authNav');

// Profile elements
const profileLink = document.getElementById('profileLink');
const profileNav = document.getElementById('profileNav');
const profileModal = document.getElementById('profileModal');
const closeProfileModal = document.getElementById('closeProfileModal');
const userFullName = document.getElementById('userFullName');
const userEmail = document.getElementById('userEmail');
const reportsList = document.getElementById('reportsList');
const logoutBtn = document.getElementById('logoutBtn');

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scrolling for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Start button functionality
    startBtn.addEventListener('click', function() {
        document.getElementById('app').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Learn More button functionality
    learnMoreBtn.addEventListener('click', function() {
        document.getElementById('about').scrollIntoView({
            behavior: 'smooth'
        });
    });

    // Upload box functionality
    uploadBox.addEventListener('click', () => fileInput.click());
    uploadBox.addEventListener('dragover', handleDragOver);
    uploadBox.addEventListener('dragleave', handleDragLeave);
    uploadBox.addEventListener('drop', handleDrop);

    // File input change
    fileInput.addEventListener('change', handleFileSelect);

    // Analyze button
    analyzeBtn.addEventListener('click', analyzeReport);

    // Copy result button
    copyResult.addEventListener('click', copyResultToClipboard);

    // Print result button
    printResult.addEventListener('click', printResult);

    // Contact form submission
    contactForm.addEventListener('submit', handleContactForm);

    // Auth functionality
    authLink.addEventListener('click', function(e) {
        e.preventDefault();
        openAuthModal('signin');
    });

    closeAuthModal.addEventListener('click', closeAuthModalFunc);

    signInTab.addEventListener('click', function() {
        showSignInForm();
    });

    signUpTab.addEventListener('click', function() {
        showSignUpForm();
    });

    authForm.addEventListener('submit', handleAuthSubmit);

    forgotPasswordBtn.addEventListener('click', handleForgotPassword);

    // Close modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === authModal) {
            closeAuthModalFunc();
        }
    });
    
    // Profile functionality
    profileLink.addEventListener('click', function(e) {
        e.preventDefault();
        openProfileModal();
    });
    
    closeProfileModal.addEventListener('click', closeProfileModalFunc);
    
    logoutBtn.addEventListener('click', handleLogout);
    
    // Close profile modal when clicking outside
    window.addEventListener('click', function(e) {
        if (e.target === profileModal) {
            closeProfileModalFunc();
        }
    });
});

// Drag and drop functionality
function handleDragOver(e) {
    e.preventDefault();
    uploadBox.classList.add('drag-over');
}

function handleDragLeave(e) {
    e.preventDefault();
    uploadBox.classList.remove('drag-over');
}

function handleDrop(e) {
    e.preventDefault();
    uploadBox.classList.remove('drag-over');
    
    const files = e.dataTransfer.files;
    if (files.length) {
        processFile(files[0]);
    }
}

// File selection handler
function handleFileSelect(e) {
    const file = e.target.files[0];
    if (file) {
        processFile(file);
    }
}

// Process uploaded file
function processFile(file) {
    const allowedTypes = ['text/plain', 'application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    
    if (!allowedTypes.includes(file.type)) {
        showToast('Please upload a valid text, PDF, or Word document', 'error');
        return;
    }

    if (file.size > 5 * 1024 * 1024) { // 5MB limit
        showToast('File size should be less than 5MB', 'error');
        return;
    }

    // For text files, read content directly
    if (file.type === 'text/plain') {
        const reader = new FileReader();
        reader.onload = function(e) {
            reportText.value = e.target.result;
            showToast('File uploaded successfully!');
        };
        reader.readAsText(file);
    } else {
        showToast('File uploaded! For PDF and Word documents, please paste the text content manually.');
    }
}

// Analyze report function
async function analyzeReport() {
    const textContent = reportText.value.trim();
    
    if (!textContent) {
        showToast('Please upload a file or paste your medical report text', 'error');
        return;
    }

    // Show processing section
    processingSection.style.display = 'block';
    resultSection.style.display = 'none';
    
    // Scroll to processing section
    processingSection.scrollIntoView({ behavior: 'smooth' });
    
    // Simulate processing steps
    const steps = document.querySelectorAll('.processing-step');
    steps.forEach((step, index) => {
        setTimeout(() => {
            steps.forEach(s => s.classList.remove('active'));
            step.classList.add('active');
        }, index * 1000);
    });

    try {
        // Simulate API call delay
        await new Promise(resolve => setTimeout(resolve, 4000));
        
        // Generate sample analysis (in real implementation, this would call your backend API)
        const analysis = generateSampleAnalysis(textContent);
        
        // Display results
        displayResults(analysis);
        
        // Hide processing, show results
        processingSection.style.display = 'none';
        resultSection.style.display = 'block';
        
        // Scroll to results
        resultSection.scrollIntoView({ behavior: 'smooth' });
        
        showToast('Analysis completed successfully!');
        
    } catch (error) {
        console.error('Analysis error:', error);
        showToast('Error analyzing report. Please try again.', 'error');
        processingSection.style.display = 'none';
    }
}

// Generate sample analysis (this would be replaced with actual AI processing)
// Enhanced medical report analysis with structured patient-friendly output
function generateSampleAnalysis(textContent) {
    // Extract key health indicators and patient info from the report text
    const { indicators: healthIndicators, patientInfo } = extractHealthIndicators(textContent);
    
    // Generate comprehensive structured analysis
    const analysis = {
        reportSummary: generateReportSummary(healthIndicators, patientInfo),
        valueComparison: generateValueComparisonTable(healthIndicators, patientInfo),
        detailedExplanation: generateDetailedExplanation(healthIndicators, patientInfo),
        nutritionPlan: generatePersonalizedNutritionPlan(healthIndicators, patientInfo),
        healthSuggestions: generateHealthSuggestions(healthIndicators, patientInfo),
        doctorQuestions: generateDoctorQuestions(healthIndicators, patientInfo),
        disclaimer: generateMedicalDisclaimer(),
        patientInfo: patientInfo,
        allIndicators: healthIndicators
    };
    
    // Save report to user account if user is logged in
    saveReportToAccount(textContent, analysis);
    
    return analysis;
}

// Generate comprehensive report summary
function generateReportSummary(healthIndicators, patientInfo) {
    let summary = "";
    
    // Personalized greeting
    if (patientInfo.name) {
        summary += `Hello ${patientInfo.name.split(' ')[0]}! `;
    } else {
        summary += "Hello! ";
    }
    
    summary += "Here's a simplified analysis of your medical report:\n\n";
    
    // Overall health status
    const abnormalCount = healthIndicators.filter(h => h.status !== 'normal').length;
    const normalCount = healthIndicators.length - abnormalCount;
    
    if (abnormalCount === 0) {
        summary += `✅ Great news! All ${healthIndicators.length} parameters in your report are within normal ranges. `;
        summary += "This suggests good overall health. Keep up the healthy habits!\n\n";
    } else {
        summary += `⚠️  We found ${abnormalCount} out of ${healthIndicators.length} parameters that need attention. `;
        summary += "These don't necessarily mean you have a serious condition, but they're worth discussing with your doctor.\n\n";
    }
    
    // Patient demographics context
    if (patientInfo.age) {
        if (patientInfo.age >= 60) {
            summary += `As a ${patientInfo.age}-year-old, some changes in test values are normal with aging, but regular monitoring is important.\n\n`;
        } else if (patientInfo.age >= 40) {
            summary += `At ${patientInfo.age} years old, maintaining preventive health measures becomes increasingly important.\n\n`;
        } else {
            summary += `Your ${patientInfo.age} years represent a great time to establish healthy habits for life.\n\n`;
        }
    }
    
    return summary;
}

// Generate value comparison table
function generateValueComparisonTable(healthIndicators, patientInfo) {
    const table = [];
    
    healthIndicators.forEach(indicator => {
        const statusSymbol = indicator.status === 'normal' ? '✅' : 
                            indicator.status === 'high' ? '🔴' : '🟡';
        
        const statusText = indicator.status === 'normal' ? 'Normal' : 
                          indicator.status === 'high' ? 'High' : 'Low';
        
        table.push({
            testName: indicator.name,
            yourValue: indicator.value,
            normalRange: indicator.normalRange,
            status: statusText,
            symbol: statusSymbol
        });
    });
    
    return table;
}

// Generate detailed explanations for each result
function generateDetailedExplanation(healthIndicators, patientInfo) {
    const explanations = [];
    
    healthIndicators.forEach(indicator => {
        let explanation = {
            testName: indicator.name,
            status: indicator.status,
            value: indicator.value,
            normalRange: indicator.normalRange,
            simpleExplanation: "",
            healthImplication: ""
        };
        
        // Generate simple explanations based on test type
        switch(indicator.category) {
            case 'glucose':
                explanation.simpleExplanation = "This measures sugar levels in your blood after fasting."
                if (indicator.status === 'high') {
                    explanation.healthImplication = "High blood sugar can make you feel tired and thirsty. It's important to check if this indicates prediabetes or diabetes."
                } else if (indicator.status === 'low') {
                    explanation.healthImplication = "Low blood sugar can cause dizziness and weakness. This might be due to medication or skipping meals."
                } else {
                    explanation.healthImplication = "Your blood sugar level is in a healthy range. Good job maintaining stable energy levels!"
                }
                break;
                
            case 'cholesterol':
                explanation.simpleExplanation = "These are fats in your blood that your body needs, but too much can be harmful."
                if (indicator.status === 'high') {
                    explanation.healthImplication = "High cholesterol usually has no symptoms but can build up in your arteries over time, making heart problems more likely."
                } else {
                    explanation.healthImplication = "Your cholesterol levels are at healthy levels, which helps protect your heart and blood vessels."
                }
                break;
                
            case 'hemoglobin':
                explanation.simpleExplanation = "This protein in your red blood cells carries oxygen throughout your body."
                if (indicator.status === 'low') {
                    explanation.healthImplication = "Low hemoglobin can make you feel tired and weak because your body isn't getting enough oxygen."
                } else if (indicator.status === 'high') {
                    explanation.healthImplication = "High hemoglobin levels can make your blood thicker, which might affect circulation."
                } else {
                    explanation.healthImplication = "Your hemoglobin level is good, meaning your body is getting the oxygen it needs."
                }
                break;
                
            case 'kidney':
                explanation.simpleExplanation = "These tests show how well your kidneys are cleaning your blood."
                if (indicator.status !== 'normal') {
                    explanation.healthImplication = "Changes in kidney function can affect how your body handles fluids and waste. Early detection helps with better management."
                } else {
                    explanation.healthImplication = "Your kidney function tests are in normal ranges, which is excellent for overall health."
                }
                break;
                
            case 'electrolytes':
                explanation.simpleExplanation = "These minerals help control body fluids, nerve signals, and muscle function."
                if (indicator.status !== 'normal') {
                    explanation.healthImplication = "Electrolyte imbalances can affect energy levels and how your muscles work."
                } else {
                    explanation.healthImplication = "Your electrolyte levels are balanced, which helps your body function properly."
                }
                break;
                
            case 'liver':
                explanation.simpleExplanation = "These tests check how well your liver is processing substances and making important proteins."
                if (indicator.status !== 'normal') {
                    explanation.healthImplication = "Liver enzyme changes can indicate how hard your liver is working to process substances."
                } else {
                    explanation.healthImplication = "Your liver function tests look good, showing healthy liver activity."
                }
                break;
                
            case 'blood_count':
                explanation.simpleExplanation = "These count different types of cells in your blood that fight infection and carry oxygen."
                if (indicator.status !== 'normal') {
                    explanation.healthImplication = "Blood cell counts outside normal ranges can affect your energy and ability to fight infections."
                } else {
                    explanation.healthImplication = "Your blood cell counts are in healthy ranges, supporting good immune function and energy."
                }
                break;
                
            default:
                explanation.simpleExplanation = "This is an important health measurement."
                if (indicator.status !== 'normal') {
                    explanation.healthImplication = "This value is outside the typical range and worth discussing with your healthcare provider."
                } else {
                    explanation.healthImplication = "This measurement is in the normal range, which is good for your health."
                }
        }
        
        explanations.push(explanation);
    });
    
    return explanations;
}

// Generate personalized nutrition plan
function generatePersonalizedNutritionPlan(healthIndicators, patientInfo) {
    const nutritionPlan = {
        title: "Personalized Nutrition Plan",
        foodsToInclude: [],
        foodsToAvoid: [],
        lifestyleTips: []
    };
    
    // Check for specific conditions and generate recommendations
    const abnormalIndicators = healthIndicators.filter(h => h.status !== 'normal');
    
    // Blood sugar management
    if (healthIndicators.some(h => h.category === 'glucose' && h.status === 'high')) {
        nutritionPlan.foodsToInclude.push(
            "🥦 Leafy greens like spinach and kale",
            "🥑 Avocados and olive oil",
            "🥚 Eggs and lean proteins",
            "🍎 Apples and berries with fiber",
            "🫘 Beans and lentils"
        );
        
        nutritionPlan.foodsToAvoid.push(
            "🍬 Candy, cookies, and sweet drinks",
            "🍩 Pastries and white bread",
            "🍚 White rice and refined grains",
            "🥔 French fries and potato chips"
        );
        
        nutritionPlan.lifestyleTips.push(
            "🍽️ Eat regular meals to keep blood sugar stable",
            "💧 Drink water instead of sugary beverages",
            "🏃‍♂️ Take a 15-minute walk after meals",
            "⏰ Don't skip breakfast - it helps control appetite"
        );
    }
    
    // Cholesterol management
    if (healthIndicators.some(h => h.category === 'cholesterol' && h.status === 'high')) {
        nutritionPlan.foodsToInclude.push(
            "🐟 Fatty fish like salmon and sardines",
            "🥜 Nuts and seeds in small portions",
            "🫘 Beans and legumes",
            "🥦 Colorful vegetables",
            "🍞 Whole grain bread and oats"
        );
        
        nutritionPlan.foodsToAvoid.push(
            "🥩 Fatty cuts of red meat",
            "🧀 Full-fat cheese and butter",
            "🍳 Fried foods and fast food",
            "🥐 Pastries and baked goods"
        );
        
        nutritionPlan.lifestyleTips.push(
            "🍳 Use olive oil instead of butter for cooking",
            "⚖️ Watch portion sizes, especially with high-fat foods",
            "🥗 Fill half your plate with vegetables",
            "⏰ Try to eat at regular times each day"
        );
    }
    
    // Anemia/low hemoglobin
    if (healthIndicators.some(h => h.category === 'hemoglobin' && h.status === 'low')) {
        nutritionPlan.foodsToInclude.push(
            "🥩 Lean red meat (iron-rich)",
            "🍗 Poultry and fish",
            "🥬 Spinach and dark leafy greens",
            "🍊 Citrus fruits for vitamin C",
            "🥚 Eggs and fortified cereals"
        );
        
        nutritionPlan.foodsToAvoid.push(
            "☕ Tea and coffee with meals (can block iron absorption)",
            "🍷 Excessive alcohol"
        );
        
        nutritionPlan.lifestyleTips.push(
            "🌞 Get some sunlight for vitamin D",
            "🥄 Cook with iron pots when possible",
            "💧 Stay hydrated throughout the day",
            "😴 Aim for 7-8 hours of sleep for recovery"
        );
    }
    
    // Kidney health
    if (healthIndicators.some(h => h.category === 'kidney' && h.status !== 'normal')) {
        nutritionPlan.foodsToInclude.push(
            "🍓 Fresh fruits (in recommended portions)",
            "🥦 Vegetables (non-potassium high if advised)",
            "🍗 Lean proteins like chicken breast",
            "🍚 White rice and white bread (lower phosphorus)",
            "💧 Water as directed by your doctor"
        );
        
        nutritionPlan.foodsToAvoid.push(
            "🥫 Processed foods high in sodium",
            "🧀 Aged cheeses and processed meats",
            "🥤 Carbonated drinks and energy drinks",
            "🥜 Nuts and seeds (if high potassium/ phosphorus)"
        );
        
        nutritionPlan.lifestyleTips.push(
            "⚖️ Monitor protein portions as advised",
            "📏 Follow your doctor's fluid recommendations",
            "🧂 Use herbs and spices instead of salt",
            "📅 Take medications exactly as prescribed"
        );
    }
    
    // General healthy eating (always include)
    nutritionPlan.foodsToInclude.push(
        "🌈 Eat a rainbow of colorful fruits and vegetables",
        "🥛 Choose low-fat dairy or fortified alternatives",
        "🌾 Include whole grains like brown rice and quinoa",
        "🥜 Add small portions of nuts and seeds"
    );
    
    nutritionPlan.lifestyleTips.push(
        "🌱 Prepare more meals at home",
        "📊 Keep a simple food diary for a week",
        "👨‍👩‍👧‍👦 Make healthy eating a family activity",
        "🌿 Start with small changes that are sustainable"
    );
    
    return nutritionPlan;
}

// Generate health suggestions based on findings
function generateHealthSuggestions(healthIndicators, patientInfo) {
    const suggestions = [];
    const abnormalIndicators = healthIndicators.filter(h => h.status !== 'normal');
    
    if (abnormalIndicators.length === 0) {
        suggestions.push(
            "🏆 Congratulations on your excellent health markers!",
            "🧘 Continue your current healthy habits",
            "📅 Schedule regular check-ups to maintain these levels",
            "👨‍👩‍👧‍👦 Be a positive example for family and friends"
        );
    } else {
        // General lifestyle improvements
        suggestions.push(
            "🚶‍♂️ Add 30 minutes of walking most days",
            "💤 Prioritize 7-9 hours of quality sleep",
            "💧 Drink 6-8 glasses of water daily",
            "📱 Limit screen time before bed"
        );
        
        // Stress management
        suggestions.push(
            "🧘 Try deep breathing or meditation for 5-10 minutes daily",
            "📋 Keep a simple journal of how you feel",
            "🌳 Spend time outdoors in nature",
            "🤝 Connect regularly with friends or family"
        );
        
        // Specific recommendations based on issues found
        abnormalIndicators.forEach(indicator => {
            switch(indicator.category) {
                case 'glucose':
                    suggestions.push(`📋 Monitor how different foods affect your energy levels`);
                    break;
                case 'cholesterol':
                    suggestions.push(`🏋️‍♂️ Include strength training 2-3 times per week`);
                    break;
                case 'hemoglobin':
                    suggestions.push(`🌞 Get some sunlight exposure for vitamin D production`);
                    break;
                case 'kidney':
                    suggestions.push(`⚖️ Follow your doctor's specific guidance closely`);
                    break;
            }
        });
    }
    
    // Age and gender specific suggestions
    if (patientInfo.age) {
        if (patientInfo.age > 50) {
            suggestions.push(
                "🗓️ Schedule regular preventive screenings as recommended",
                "🧠 Stay mentally active with reading, puzzles, or learning new skills"
            );
        } else if (patientInfo.age < 30) {
            suggestions.push(
                "🌟 This is a great time to build strong healthy habits",
                "🗓️ Consider establishing relationships with healthcare providers"
            );
        }
    }
    
    return suggestions;
}

// Generate doctor questions based on findings
function generateDoctorQuestions(healthIndicators, patientInfo) {
    const questions = [];
    const abnormalIndicators = healthIndicators.filter(h => h.status !== 'normal');
    
    if (abnormalIndicators.length > 0) {
        // Main concern questions
        questions.push(
            "What do these results mean for my immediate health?",
            "Should I repeat these tests, and how soon?",
            "Are these changes something I should worry about?"
        );
        
        // Treatment and management questions
        abnormalIndicators.forEach(indicator => {
            if (indicator.category === 'glucose') {
                questions.push("Do I need to check my blood sugar at home?");
                questions.push("Would medication help, or can I manage this with lifestyle changes?");
            } else if (indicator.category === 'cholesterol') {
                questions.push("What are my options for managing cholesterol - diet, exercise, or medication?");
                questions.push("How quickly should I expect to see improvements?");
            } else if (indicator.category === 'hemoglobin') {
                questions.push("Should I take iron supplements or can I improve this through food?");
                questions.push("Are there other tests I should consider for the underlying cause?");
            } else if (indicator.category === 'kidney') {
                questions.push("How can I protect my kidney health going forward?");
                questions.push("Are there any medications I should avoid?");
            }
        });
        
        // General monitoring questions
        if (patientInfo.age) {
            questions.push(`How does my age factor into these results and treatment options?`);
            questions.push(`Given my age of ${patientInfo.age}, how often should I have follow-up tests?`);
        } else {
            questions.push("How often should I be monitoring these values?");
        }
        
        questions.push("What warning signs should prompt me to call you sooner?");
        questions.push("Can you refer me to any specialists who might help?");
    
    } else {
        // For normal results
        questions.push(
            "How often should I get these tests repeated?",
            "What can I do to keep these values in healthy ranges?",
            "Should I be taking any vitamins or supplements?",
            "What lifestyle habits would you most recommend I focus on?");
        
        if (patientInfo.age && patientInfo.age > 40) {
            questions.push("Based on my age, are there additional screening tests you recommend?");
        }
    }
    
    if (patientInfo.gender) {
        questions.push("Are there gender-specific considerations for managing these results?");
    }
    
    return questions;
}

// Generate standard medical disclaimer
function generateMedicalDisclaimer() {
    return `⚠️ IMPORTANT MEDICAL DISCLAIMER ⚠️

This analysis is for educational purposes only and should not replace professional medical advice, diagnosis, or treatment. The information provided here:

• Is based on general medical knowledge and standard reference ranges
• Does not constitute a medical diagnosis
• Should not be used to make treatment decisions
• May not account for your complete medical history
• Cannot replace consultation with qualified healthcare providers

Always consult with your doctor or healthcare provider about any medical concerns. They can provide personalized advice based on your complete health picture, medical history, and individual circumstances.

If you have any urgent health concerns, contact your healthcare provider immediately or seek emergency care.`;
}

// Enhanced display function for structured analysis results
function displayResults(analysis) {
    // Display Report Summary
    document.getElementById('summaryContent').innerHTML = `
        <div class="structured-section">
            <h3>📋 Report Summary</h3>
            <div class="summary-text">${analysis.reportSummary.replace(/\n/g, '<br>')}</div>
        </div>
    `;
    
    // Display Value Comparison Table
    const abnormalContent = document.getElementById('abnormalContent');
    abnormalContent.innerHTML = '';
    
    if (analysis.valueComparison && analysis.valueComparison.length > 0) {
        let tableHTML = '';
        tableHTML += '<div class="structured-section">';
        tableHTML += '<h3>📊 Value Comparison Table</h3>';
        tableHTML += '<div class="comparison-table">';
        tableHTML += '<table>';
        tableHTML += '<thead><tr><th>Test Name</th><th>Your Value</th><th>Normal Range</th><th>Status</th></tr></thead>';
        tableHTML += '<tbody>';
        
        analysis.valueComparison.forEach(item => {
            const statusClass = item.status === 'Normal' ? 'status-normal' : 
                              item.status === 'High' ? 'status-high' : 'status-low';
            
            tableHTML += `<tr><td><strong>${item.testName}</strong></td><td>${item.yourValue}</td><td>${item.normalRange}</td><td class="${statusClass}">${item.symbol} ${item.status}</td></tr>`;
        });
        
        tableHTML += '</tbody></table></div></div>';
        abnormalContent.innerHTML = tableHTML;
    }
    
    // Display Detailed Explanations
    const explanationContent = document.getElementById('explanationContent');
    explanationContent.innerHTML = '';
    
    if (analysis.detailedExplanation && analysis.detailedExplanation.length > 0) {
        let explanationHTML = '';
        explanationHTML += '<div class="structured-section">';
        explanationHTML += '<h3>🔍 Detailed Explanation</h3>';
        explanationHTML += '<div class="explanations-container">';
        
        analysis.detailedExplanation.forEach(item => {
            const statusClass = item.status === 'normal' ? 'explanation-normal' : 
                              item.status === 'high' ? 'explanation-high' : 'explanation-low';
            
            explanationHTML += `<div class="explanation-item ${statusClass}">`;
            explanationHTML += `<h4>${item.testName} (${item.value})</h4>`;
            explanationHTML += `<p><strong>What it measures:</strong> ${item.simpleExplanation}</p>`;
            explanationHTML += `<p><strong>What this means for your health:</strong> ${item.healthImplication}</p>`;
            explanationHTML += `<div class="normal-range-info">Normal range: ${item.normalRange}</div>`;
            explanationHTML += '</div>';
        });
        
        explanationHTML += '</div></div>';
        explanationContent.innerHTML = explanationHTML;
    }
    
    // Display Nutrition & Diet Plan
    const nutritionContent = document.getElementById('nutritionContent');
    nutritionContent.innerHTML = '';
    
    if (analysis.nutritionPlan) {
        let nutritionHTML = '';
        nutritionHTML += '<div class="structured-section">';
        nutritionHTML += '<h3>🍎 Nutrition & Diet Plan</h3>';
        nutritionHTML += '<div class="nutrition-plan">';
        
        nutritionHTML += '<div class="nutrition-section"><h4>Foods to Include:</h4><ul>';
        analysis.nutritionPlan.foodsToInclude.forEach(food => {
            nutritionHTML += `<li>${food}</li>`;
        });
        nutritionHTML += '</ul></div>';
        
        nutritionHTML += '<div class="nutrition-section"><h4>Foods to Avoid/Limit:</h4><ul>';
        analysis.nutritionPlan.foodsToAvoid.forEach(food => {
            nutritionHTML += `<li>${food}</li>`;
        });
        nutritionHTML += '</ul></div>';
        
        nutritionHTML += '<div class="nutrition-section"><h4>Lifestyle Tips:</h4><ul>';
        analysis.nutritionPlan.lifestyleTips.forEach(tip => {
            nutritionHTML += `<li>${tip}</li>`;
        });
        nutritionHTML += '</ul></div>';
        
        nutritionHTML += '</div></div>';
        nutritionContent.innerHTML = nutritionHTML;
    }
    
    // Display Health Suggestions
    let suggestionsHTML = '';
    suggestionsHTML += '<div class="structured-section">';
    suggestionsHTML += '<h3>💪 Health Suggestions</h3>';
    suggestionsHTML += '<div class="suggestions-container"><ul>';
    
    analysis.healthSuggestions.forEach(suggestion => {
        suggestionsHTML += `<li>${suggestion}</li>`;
    });
    
    suggestionsHTML += '</ul></div></div>';
    
    // Add to explanation section
    if (explanationContent.innerHTML) {
        explanationContent.innerHTML += suggestionsHTML;
    } else {
        explanationContent.innerHTML = suggestionsHTML;
    }
    
    // Display Doctor Questions
    const questionsContent = document.getElementById('questionsContent');
    questionsContent.innerHTML = '';
    
    if (analysis.doctorQuestions && analysis.doctorQuestions.length > 0) {
        let questionsHTML = '';
        questionsHTML += '<div class="structured-section">';
        questionsHTML += '<h3>❓ Questions for Your Doctor</h3>';
        questionsHTML += '<div class="questions-container"><ul>';
        
        analysis.doctorQuestions.forEach(question => {
            questionsHTML += `<li>${question}</li>`;
        });
        
        questionsHTML += '</ul></div></div>';
        questionsContent.innerHTML = questionsHTML;
    }
    
    // Display Disclaimer
    let disclaimerHTML = '';
    disclaimerHTML += '<div class="structured-section">';
    disclaimerHTML += '<h3>⚠️ Important Disclaimer</h3>';
    disclaimerHTML += '<div class="disclaimer-container">';
    disclaimerHTML += `<pre>${analysis.disclaimer}</pre>`;
    disclaimerHTML += '</div></div>';
    
    // Add to questions section
    if (questionsContent.innerHTML) {
        questionsContent.innerHTML += disclaimerHTML;
    } else {
        questionsContent.innerHTML = disclaimerHTML;
    }
}

// Save report to user account
function saveReportToAccount(originalText, analysis) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        const reportId = Date.now();
        const report = {
            id: reportId,
            originalText: originalText.substring(0, 100) + '...', // Store truncated version
            analysis: analysis,
            date: new Date().toISOString(),
            title: `Report ${new Date().toLocaleDateString()}`
        };
        
        // Load existing reports and add new one
        const user = {...currentUser};
        if (!user.reports) {
            user.reports = [];
        }
        user.reports.unshift(report); // Add to beginning of array
        
        localStorage.setItem('currentUser', JSON.stringify(user));
    }
}

// Display analysis results
function displayResults(analysis) {
    // Display summary
    document.getElementById('summaryContent').innerHTML = `
        <p>${analysis.summary}</p>
    `;
    
    // Display abnormal values
    const abnormalContent = document.getElementById('abnormalContent');
    abnormalContent.innerHTML = '';
    
    analysis.abnormalValues.forEach(item => {
        const valueClass = item.status === 'high' ? 'abnormal-value' : 'normal-value';
        const statusText = item.status === 'high' ? 'Above Normal' : 'Below Normal';
        
        abnormalContent.innerHTML += `
            <div class="abnormal-item">
                <strong>${item.name}:</strong> 
                <span class="${valueClass}">${item.value}</span>
                <span>(${item.normalRange}) - ${statusText}</span>
            </div>
        `;
    });
    
    // Display term explanations
    const explanationContent = document.getElementById('explanationContent');
    explanationContent.innerHTML = '';
    
    analysis.explanations.forEach(item => {
        explanationContent.innerHTML += `
            <div class="explanation-item">
                <h4>${item.term}</h4>
                <p>${item.explanation}</p>
            </div>
        `;
    });
    
    // Display doctor questions
    const questionsContent = document.getElementById('questionsContent');
    questionsContent.innerHTML = '<ul>';
    
    analysis.questions.forEach(question => {
        questionsContent.innerHTML += `<li>${question}</li>`;
    });
    
    questionsContent.innerHTML += '</ul>';
}

// Copy result to clipboard
function copyResultToClipboard() {
    const resultContent = document.querySelector('.result-content').innerText;
    
    navigator.clipboard.writeText(resultContent).then(() => {
        showToast('Results copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy: ', err);
        showToast('Failed to copy results', 'error');
    });
}

// Print result
function printAnalysisResult() {
    const printContent = document.querySelector('.result-section').innerHTML;
    const originalContent = document.body.innerHTML;
    
    document.body.innerHTML = `
        <html>
            <head>
                <title>Medical Report Analysis</title>
                <style>
                    body { font-family: Arial, sans-serif; margin: 20px; }
                    .result-section { max-width: 800px; margin: 0 auto; }
                    .result-header { border-bottom: 2px solid #333; padding-bottom: 10px; margin-bottom: 20px; }
                    .result-content > div { margin-bottom: 20px; padding: 15px; background: #f9f9f9; }
                    h3 { color: #1a237e; }
                    .abnormal-value { background: #ffebee; color: #c62828; padding: 2px 6px; }
                    .normal-value { background: #e8f5e8; color: #2e7d32; padding: 2px 6px; }
                </style>
            </head>
            <body>
                ${printContent}
            </body>
        </html>
    `;
    
    window.print();
    document.body.innerHTML = originalContent;
    location.reload();
}

// Handle contact form submission
function handleContactForm(e) {
    e.preventDefault();
    
    const formData = new FormData(e.target);
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const message = e.target.querySelector('textarea').value;
    
    // In real implementation, send to backend
    console.log('Contact form submitted:', { name, email, message });
    
    showToast('Message sent successfully! We\'ll get back to you soon.');
    e.target.reset();
}

// Show toast notification
function showToast(message, type = 'success') {
    toastMessage.textContent = message;
    toast.className = `toast show ${type}`;
    
    setTimeout(() => {
        toast.className = 'toast';
    }, 3000);
}

// Smooth scroll polyfill for older browsers
if (!('scrollBehavior' in document.documentElement.style)) {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView();
            }
        });
    });
}

// Authentication Functions

function openAuthModal(mode = 'signin') {
    if (mode === 'signup') {
        showSignUpForm();
    } else {
        showSignInForm();
    }
    authModal.style.display = 'block';
}

function closeAuthModalFunc() {
    authModal.style.display = 'none';
}

function showSignInForm() {
    signInTab.classList.add('active');
    signUpTab.classList.remove('active');
    confirmPasswordGroup.style.display = 'none';
    nameGroup.style.display = 'none';
    authSubmitBtn.textContent = 'Sign In';
    authModalTitle.textContent = 'Sign In';
    forgotPasswordBtn.style.display = 'inline';
    authForm.setAttribute('data-mode', 'signin');
}

function showSignUpForm() {
    signUpTab.classList.add('active');
    signInTab.classList.remove('active');
    confirmPasswordGroup.style.display = 'block';
    nameGroup.style.display = 'block';
    authSubmitBtn.textContent = 'Sign Up';
    authModalTitle.textContent = 'Sign Up';
    forgotPasswordBtn.style.display = 'none';
    authForm.setAttribute('data-mode', 'signup');
}

function handleAuthSubmit(e) {
    e.preventDefault();
    
    const mode = authForm.getAttribute('data-mode');
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    if (mode === 'signup') {
        const confirmPassword = document.getElementById('confirmPassword').value;
        const fullName = document.getElementById('fullName').value;
        
        // Validation
        if (password !== confirmPassword) {
            showToast('Passwords do not match', 'error');
            return;
        }
        
        if (password.length < 6) {
            showToast('Password must be at least 6 characters', 'error');
            return;
        }
        
        // In a real app, you would send this to your backend
        // For now, we'll simulate successful signup
        registerUser(email, password, fullName);
    } else {
        // Sign in
        authenticateUser(email, password);
    }
}

function registerUser(email, password, fullName) {
    // Simulate API call to register user
    setTimeout(() => {
        // Store user info in localStorage (in a real app, this would be a session)
        const user = {
            id: Date.now(), // In a real app, this would come from the server
            email,
            fullName,
            createdAt: new Date().toISOString(),
            reports: [] // Initialize empty reports array
        };
        
        localStorage.setItem('currentUser', JSON.stringify(user));
        updateAuthUI(true, fullName);
        closeAuthModalFunc();
        showToast('Registration successful! Welcome to MediSimplify AI.');
    }, 1000);
}

function authenticateUser(email, password) {
    // In a real app, you would send credentials to your backend
    // For now, we'll check against localStorage
    const storedUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (storedUser && storedUser.email === email) {
        // In a real app, you would verify the password
        updateAuthUI(true, storedUser.fullName);
        closeAuthModalFunc();
        showToast('Welcome back! You are now signed in.');
    } else {
        showToast('Invalid email or password', 'error');
    }
}

function handleForgotPassword() {
    const email = prompt('Please enter your email address:');
    if (email) {
        // In a real app, you would send a reset link to the email
        showToast('Password reset instructions sent to your email.');
    }
}

function updateAuthUI(isLoggedIn, userName = '') {
    if (isLoggedIn) {
        authLink.textContent = userName || 'Account';
        authLink.href = '#';
        authNav.style.display = 'none';
        profileNav.style.display = 'block';
    } else {
        authLink.textContent = 'Sign In';
        authLink.href = '#';
        authNav.style.display = 'block';
        profileNav.style.display = 'none';
    }
}

// Open profile modal
function openProfileModal() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser) {
        userFullName.textContent = currentUser.fullName || currentUser.email;
        userEmail.textContent = currentUser.email;
        
        // Load user reports
        loadUserReports(currentUser);
        
        profileModal.style.display = 'block';
    }
}

// Close profile modal
function closeProfileModalFunc() {
    profileModal.style.display = 'none';
}

// Load user reports
function loadUserReports(user) {
    if (user.reports && user.reports.length > 0) {
        reportsList.innerHTML = '';
        
        user.reports.forEach(report => {
            const reportElement = document.createElement('div');
            reportElement.className = 'report-item';
            
            const formattedDate = new Date(report.date).toLocaleString();
            
            reportElement.innerHTML = `
                <h5>${report.title}</h5>
                <p><strong>Date:</strong> ${formattedDate}</p>
                <p><strong>Summary:</strong> ${report.originalText}</p>
                <button class="btn btn-small" onclick="loadReportDetails(${report.id})">View Details</button>
            `;
            
            reportsList.appendChild(reportElement);
        });
    } else {
        reportsList.innerHTML = '<p class="no-reports-message">No reports saved yet. Analyze your first medical report to get started.</p>';
    }
}

// Load report details
function loadReportDetails(reportId) {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (currentUser && currentUser.reports) {
        const report = currentUser.reports.find(r => r.id == reportId);
        if (report) {
            // Display the report analysis
            displayResults(report.analysis);
            
            // Show results section
            document.getElementById('processingSection').style.display = 'none';
            document.getElementById('resultSection').style.display = 'block';
            
            // Scroll to results
            document.getElementById('resultSection').scrollIntoView({ behavior: 'smooth' });
            
            // Close profile modal
            closeProfileModalFunc();
            
            showToast('Report loaded successfully!');
        }
    }
}

// Handle logout
function handleLogout() {
    if (confirm('Are you sure you want to log out?')) {
        localStorage.removeItem('currentUser');
        updateAuthUI(false);
        closeProfileModalFunc();
        showToast('You have been logged out successfully.');
    }
}

// Check if user is logged in on page load
window.addEventListener('load', function() {
    const storedUser = JSON.parse(localStorage.getItem('currentUser'));
    if (storedUser) {
        updateAuthUI(true, storedUser.fullName);
    }
});

// Add scroll animation effects
window.addEventListener('scroll', function() {
    const elements = document.querySelectorAll('.feature-card, .step, .stat-item');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
});

// Initialize animations
document.querySelectorAll('.feature-card, .step, .stat-item').forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(20px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});