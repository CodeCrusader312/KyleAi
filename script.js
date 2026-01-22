const CONFIG = {
    PASSWORD: "Kimpa-oy",
    USER_NAME: "",
    QUESTIONS: [
        // FLIRTY QUESTIONS LIKE THE ORIGINAL!
        {
            id: 1,
            text: (name) => `Alright ${name}, If Keifer teased you right now, how would you react? 😌`,
            type: "text",
            botResponse: (name) => `Ooh interesting ${name}! Keifer will LOVE that answer! 😄💕`,
            emoji: "🧠",
            category: "first-impression"
        },
        {
            id: 2,
            text: (name) => `If Keifer were a type of food, what would he be and why? 🍕`,
            type: "text",
            botResponse: (name) => `Delicious choice ${name}! I'm noting that in his flavor profile 😋`,
            emoji: "🍰",
            category: "fun"
        },
        {
            id: 3,
            text: (name) => `Do you feel closer to Keifer now than before? Why or why not? 💫`,
            type: "text",
            botResponse: (name) => `That's so sweet ${name}! Now I'm smiling too! ✨`,
            emoji: "🌟",
            category: "charming"
        },
        {
            id: 4,
            text: (name) => `What's the feeling you get when Keifer enters the room? 🦋`,
            type: "text",
            botResponse: (name) => `Love those emojis ${name}! Keifer will treasure that memory forever! 🎬`,
            emoji: "💭",
            category: "memories"
        },
        {
            id: 5,
            text: (name) => `If Keifer looked at you right now, what do you think he'd be thinking? 👀`,
            type: "text",
            botResponse: (name) => `That's genuinely thoughtful ${name}! Small things mean a lot, right? 🥹`,
            emoji: "💝",
            category: "appreciation"
        },
        {
            id: 6,
            text: (name) => `If you could describe the way Keifer looks at you, how would you? 👀✨`,
            type: "text",
            botResponse: (name) => `Amazing choice ${name}! He'd definitely use it to spread joy! 😁`,
            emoji: "⚡",
            category: "imagination"
        },
        {
            id: 7,
            text: (name) => `What's something about Keifer that surprised you in a good way? ✨`,
            type: "text",
            botResponse: (name) => `That's a beautiful surprise ${name}! He keeps getting better, doesn't he? 💎`,
            emoji: "✨",
            category: "uniqueness"
        },
        {
            id: 8,
            text: (name) => `Why Keifer 🎯`,
            type: "text",
            botResponse: (name) => `That's beautiful ${name}! It's amazing how he knows how to cheer you up! ☀️`,
            emoji: "🌈",
            category: "comfort"
        },
        {
            id: 9,
            text: (name) => `What's something you'd love to do with Keifer that you haven't done yet? 🌟`,
            type: "text",
            botResponse: (name) => `That sounds perfect ${name}! Maybe you should plan that together! 👀`,
            emoji: "💌",
            category: "future"
        },
        {
            id: 10,
            text: (name) => `On a scale of 1-10, how happy do you feel chatting with me right now? 😊`,
            type: "text",
            botResponse: (name) => `Thank you ${name}! That makes me happy too! You're amazing! 🎉`,
            emoji: "🎯",
            category: "finale"
        }
    ],
    RESPONSES: [],
    SPECIAL_CODES: [],
    START_TIME: null,
    CURRENT_QUESTION: 0,
    NAME_COLLECTED: false
};

// ADD THIS SECTION - AI Truth Section
const BOT_TRUTH = {
    aiGenerated: [
        "Just FYI: I generated these questions myself! Keifer just told me to chat with you, I came up with the questions! 🤖",
        "PS: These are MY questions! Keifer didn't program them - I'm using my AI brain to ask what I think is interesting! 🧠",
        "Confession: Keifer didn't give me these questions. I'm making them up as we go! 😅",
        "Secret: I'm asking these questions because I want to, not because Keifer programmed them! 🤫",
        "Truth time: Keifer just said 'chat with her' - I'm coming up with these questions myself! ✨",
        "Real talk: These questions are 100% from me, your friendly neighborhood AI! 😊",
        "FYI: No question scripts from Keifer here - this is all improvised by me! 🎭",
        "Just so you know: Keifer didn't plan this - I'm winging it with these questions! 🦋",
        "Confession hour: I'm not following Keifer's script. I'm asking what I think is fun! 🎉",
        "Spoiler: Keifer has no idea what questions I'm asking you right now! 😂"
    ],
    
    aiThinking: [
        "My AI brain thought you'd enjoy this question! 🤔",
        "I calculated you'd find this question interesting! 🔢",
        "My algorithms determined this would be a good question! 💻",
        "I processed data and decided to ask this! 📊",
        "My neural network suggested this question! 🧠",
        "After analyzing, I thought to ask this! 📈",
        "I computed this would be a fun question! ⚡",
        "My AI intuition told me to ask this! 💫",
        "I hypothesized you'd like this question! 🔮",
        "My digital brain came up with this! 💾"
    ]
};

// Emotion System - ALL PNG FILES
const EMOTIONS = {
    DEFAULT: "images/Smiling 2.png",
    THINKING: "images/Thinking.png",
    SAD: "images/Sad.png",
    LAUGHING: "images/Laughing.png",
    INLOVE: "images/Inlove.png",
    BLOWING_KISS: "images/Blowing a kiss.png"
};

// Boring word detection
const BORING_WORDS = ['ok', 'okay', 'yes', 'no', 'idk', 'nothing', 'maybe', 'yea', 'yep', 'nah', 'nope', 'sure', 'fine', 'cool'];

// Flirty codes for Keifer
const SPECIAL_CODES = [
    "0101-AX9-11",
    "1100-K7F-42",
    "0010-QM8-90",
    "1011-ZP3-66",
    "0110-R4C-28",
    "1001-TN2-57",
    "0001-JX5-83",
    "1110-ME7-19",
    "0100-WL6-74",
    "1010-H9D-05"
];

// Fun responses after each answer
const FUN_RESPONSES = [
    "Keifer's gonna smile so big when he reads that! 😊",
    "That answer deserves a place in the highlights reel! 🎬",
    "Wow, that's genuinely sweet! I love it! 💕",
    "Keifer's heart is definitely doing a happy dance right now! 💓",
    "That's the most adorable thing I've heard today! 🥹",
    "Keifer will cherish that answer forever! 💎",
    "That made me smile so much! 🐝",
    "You have such a beautiful way with words! 🌟",
    "Keifer is incredibly lucky to have you in his life! 🍀",
    "Bravo! That answer gets a perfect score! 👏"
];

// Generate special code
function generateSpecialCode() {
    return SPECIAL_CODES[Math.floor(Math.random() * SPECIAL_CODES.length)];
}

// Emotion Management
function updateEmotion(emotion) {
    const avatar = document.getElementById('botAvatar');
    if (!avatar) return;
    
    avatar.style.opacity = '0.5';
    setTimeout(() => {
        avatar.src = emotion;
        avatar.style.opacity = '1';
    }, 200);
}

// ADD THIS FUNCTION - AI Truth function
function showAITruth() {
    const truths = BOT_TRUTH.aiGenerated;
    const truth = truths[Math.floor(Math.random() * truths.length)];
    
    const truthDiv = document.createElement('div');
    truthDiv.className = 'ai-truth-message';
    
    truthDiv.innerHTML = `
        <div class="bot-avatar-small">
            <img src="${EMOTIONS.LAUGHING}" alt="KyleAI">
        </div>
        <div class="bot-content">
            <div class="message-header">
                <span class="sender">KyleAI</span>
                <span class="timestamp">${getCurrentTime()}</span>
            </div>
            <div class="message-content">
                <em>🤖 ${truth}</em>
            </div>
        </div>
    `;
    
    elements.chatMessages.appendChild(truthDiv);
    scrollToBottom();
}

// ADD THIS FUNCTION - AI Thinking function
function showAIThinking() {
    const thoughts = BOT_TRUTH.aiThinking;
    const thought = thoughts[Math.floor(Math.random() * thoughts.length)];
    
    const thoughtDiv = document.createElement('div');
    thoughtDiv.className = 'ai-thought-message';
    
    thoughtDiv.innerHTML = `
        <div class="bot-avatar-small">
            <img src="${EMOTIONS.THINKING}" alt="KyleAI">
        </div>
        <div class="bot-content">
            <div class="message-content">
                <em>💭 ${thought}</em>
            </div>
        </div>
    `;
    
    elements.chatMessages.appendChild(thoughtDiv);
    scrollToBottom();
}

// DOM Elements
const elements = {
    welcomeScreen: document.getElementById('welcomeScreen'),
    chatScreen: document.getElementById('chatScreen'),
    passwordInput: document.getElementById('passwordInput'),
    loginBtn: document.getElementById('loginBtn'),
    passwordError: document.getElementById('passwordError'),
    chatMessages: document.getElementById('chatMessages'),
    messageInput: document.getElementById('messageInput'),
    sendBtn: document.getElementById('sendBtn'),
    typingIndicator: document.getElementById('typingIndicator'),
    progressText: document.getElementById('progressText'),
    progressFill: document.getElementById('progressFill'),
    thankyouModal: document.getElementById('thankyouModal'),
    closeModal: document.querySelector('.close-modal'),
    binaryCodesList: document.getElementById('binaryCodesList'),
    copyCodesBtn: document.getElementById('copyCodesBtn'),
    finishBtn: document.getElementById('finishBtn'),
    charCount: document.getElementById('charCount')
};

// Track if we're in name collection mode
let isCollectingName = false;

// Initialize
function init() {
    console.log("Initializing KyleAI...");
    
    // Generate special codes
    CONFIG.QUESTIONS.forEach((_, index) => {
        CONFIG.SPECIAL_CODES[index] = generateSpecialCode();
    });
    
    // Event Listeners
    elements.loginBtn.addEventListener('click', handleLogin);
    elements.passwordInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });
    
    elements.passwordInput.focus();
    
    // Set up chat handlers
    elements.sendBtn.addEventListener('click', () => {
        if (isCollectingName) {
            handleNameInput();
        } else {
            sendMessage();
        }
    });
    
    elements.messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            if (!elements.sendBtn.disabled) {
                if (isCollectingName) {
                    handleNameInput();
                } else {
                    sendMessage();
                }
            }
        }
    });
    
    elements.messageInput.addEventListener('input', updateCharCount);
    elements.closeModal.addEventListener('click', hideThankYouModal);
    elements.copyCodesBtn.addEventListener('click', copySpecialCodes);
    elements.finishBtn.addEventListener('click', finishChat);
    
    elements.thankyouModal.addEventListener('click', (e) => {
        if (e.target === elements.thankyouModal) hideThankYouModal();
    });
    
    console.log("KyleAI initialized! Ready for flirty conversation.");
}

// Handle Login
function handleLogin() {
    const password = elements.passwordInput.value.trim();
    
    if (password === CONFIG.PASSWORD) {
        elements.passwordError.style.display = 'none';
        elements.passwordInput.value = '';
        
        elements.welcomeScreen.classList.remove('active');
        elements.chatScreen.classList.add('active');
        
        startChat();
    } else {
        elements.passwordError.style.display = 'flex';
        elements.passwordInput.value = '';
        elements.passwordInput.focus();
        
        elements.passwordInput.style.animation = 'none';
        setTimeout(() => {
            elements.passwordInput.style.animation = 'shake 0.5s';
        }, 10);
    }
}

// Start Chat with FLIRTY CONVERSATION!
async function startChat() {
    CONFIG.START_TIME = new Date();
    CONFIG.CURRENT_QUESTION = 0;
    CONFIG.RESPONSES = [];
    CONFIG.NAME_COLLECTED = false;
    isCollectingName = true;
    
    elements.chatMessages.innerHTML = '';
    elements.messageInput.disabled = false;
    elements.sendBtn.disabled = false;
    
    updateEmotion(EMOTIONS.DEFAULT);
    
    // FLIRTY INTRODUCTION
    await showBotMessage("✨ *KEIFER'S SPECIAL AI ACTIVATED!* ✨", 0);
    await delay(1200);
    
    await showBotMessage("Hi there! 👋 I'm **KyleAI**! 🤖", 0);
    await delay(1500);
    
    await showBotMessage("My amazing creator **Keifer** programmed me to have this super fun chat with you! 😄", 0);
    await delay(1800);
    
    // ADD THIS PART - AI TRUTH CONFESSION
    await showBotMessage("Quick confession though...", 0);
    await delay(1000);
    await showBotMessage("Keifer just told me to chat with you...", 0);
    await delay(1200);
    await showBotMessage("But he didn't give me any specific questions! I'm coming up with these myself! 😅", 0);
    await delay(1500);
    await showBotMessage("So if these questions are cheesy or random... that's on me, not Keifer! 🤖", 0);
    await delay(1500);
    
    await showBotMessage("But first... what should I call you? 💫", 0);
    
    elements.messageInput.placeholder = "Tell me your name...";
    elements.messageInput.focus();
}

// Handle Name Input
async function handleNameInput() {
    const name = elements.messageInput.value.trim();
    
    if (!name) {
        showBotMessage("I'd love to know what to call you! What's your name? 🌟");
        return;
    }
    
    CONFIG.USER_NAME = name;
    CONFIG.NAME_COLLECTED = true;
    isCollectingName = false;
    
    showUserMessage(name);
    
    elements.messageInput.value = '';
    updateCharCount();
    
    updateEmotion(EMOTIONS.INLOVE);
    await delay(800);
    await showBotMessage(`Ooh, ${name}! What a beautiful name! 🌟`);
    await delay(1000);
    await showBotMessage(`Perfect! Now I know I'm talking to the amazing ${name}! 🥰`);
    await delay(1200);
    updateEmotion(EMOTIONS.DEFAULT);
    await showBotMessage(`Okay ${name}, get ready for some fun questions about Keifer! 😉`);
    await delay(1000);
    await showBotMessage(`Don't worry, this is all super chill and fun! Keifer just wants to know... well, you'll see! 👀`);
    await delay(1200);
    
    elements.messageInput.placeholder = "Type your answer here... (Press Enter to send)";
    
    await delay(800);
    askNextQuestion();
}

// Show Bot Message with Avatar
async function showBotMessage(text, delayMs = 0) {
    await delay(delayMs);
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message bot-message';
    const messageId = `msg-${Date.now()}`;
    messageDiv.id = messageId;
    
    messageDiv.innerHTML = `
        <div class="bot-avatar-small">
            <img src="${EMOTIONS.DEFAULT}" alt="KyleAI">
        </div>
        <div class="bot-content">
            <div class="message-header">
                <span class="sender">KyleAI</span>
                <span class="timestamp">${getCurrentTime()}</span>
            </div>
            <div class="message-content">${text}</div>
        </div>
    `;
    
    elements.chatMessages.appendChild(messageDiv);
    scrollToBottom();
    
    if (text.length > 10) {
        await simulateTyping(messageId, text);
    } else {
        await delay(500);
    }
}

// Simulate typing
async function simulateTyping(elementId, fullText) {
    return new Promise(resolve => {
        const element = document.getElementById(elementId);
        const contentElement = element.querySelector('.message-content');
        contentElement.innerHTML = '';
        
        let i = 0;
        const typingSpeed = 30 + Math.random() * 30;
        
        function typeCharacter() {
            if (i < fullText.length) {
                contentElement.innerHTML += fullText.charAt(i);
                i++;
                scrollToBottom();
                setTimeout(typeCharacter, typingSpeed);
            } else {
                resolve();
            }
        }
        
        typeCharacter();
    });
}

// Ask Next Question - UPDATED WITH AI TRUTH
async function askNextQuestion() {
    if (CONFIG.CURRENT_QUESTION < CONFIG.QUESTIONS.length) {
        const question = CONFIG.QUESTIONS[CONFIG.CURRENT_QUESTION];
        
        updateEmotion(EMOTIONS.THINKING);
        showTypingIndicator();
        
        setTimeout(async () => {
            hideTypingIndicator();
            updateEmotion(EMOTIONS.DEFAULT);
            
            const questionText = typeof question.text === 'function' 
                ? question.text(CONFIG.USER_NAME || "there")
                : question.text;
                
            await showBotMessage(questionText);
            
            // 25% chance to show AI thinking process
            if (Math.random() < 0.25) {
                setTimeout(() => {
                    showAIThinking();
                }, 500);
            }
            
            // 15% chance to confess it's AI-generated
            if (Math.random() < 0.15 && CONFIG.CURRENT_QUESTION > 2) {
                setTimeout(() => {
                    showAITruth();
                }, 1000);
            }
            
            updateProgress();
            elements.messageInput.focus();
        }, 1000 + Math.random() * 500);
    } else {
        endChat();
    }
}

// Send Message with FLIRTY responses!
async function sendMessage() {
    if (isCollectingName || !CONFIG.NAME_COLLECTED) {
        console.log("Still collecting name or not ready yet");
        return;
    }
    
    const message = elements.messageInput.value.trim();
    
    if (!message || message.length > 300) {
        if (message.length > 300) {
            showBotMessage("That's a bit long! Can you shorten it a bit? 📝");
        }
        return;
    }
    
    const isBoring = BORING_WORDS.includes(message.toLowerCase()) || message.length < 5;
    
    const question = CONFIG.QUESTIONS[CONFIG.CURRENT_QUESTION];
    const response = {
        questionId: question.id,
        question: typeof question.text === 'function' ? question.text(CONFIG.USER_NAME || "there") : question.text,
        answer: message,
        timestamp: new Date().toISOString(),
        category: question.category,
        specialCode: CONFIG.SPECIAL_CODES[CONFIG.CURRENT_QUESTION],
        userName: CONFIG.USER_NAME,
        isBoring: isBoring
    };
    
    CONFIG.RESPONSES.push(response);
    
    showUserMessage(message);
    elements.messageInput.value = '';
    updateCharCount();
    
    updateEmotion(EMOTIONS.THINKING);
    showTypingIndicator();
    
    setTimeout(async () => {
        hideTypingIndicator();
        
        if (isBoring) {
            updateEmotion(EMOTIONS.SAD);
            await showBotMessage("Aww, is that all? 🥺 I'm analyzing your heart here, give me a bit more detail than that!");
            
            setTimeout(() => {
                updateEmotion(EMOTIONS.DEFAULT);
                showBotMessage(`Come on ${CONFIG.USER_NAME}, I know you can do better! Tell me more about that! 💪`);
                elements.messageInput.focus();
            }, 1000);
            
            return;
        } else {
            updateEmotion(EMOTIONS.DEFAULT);
            
            const useFunResponse = Math.random() > 0.3;
            let botReply = useFunResponse ? 
                FUN_RESPONSES[Math.floor(Math.random() * FUN_RESPONSES.length)] : 
                (typeof question.botResponse === 'function' 
                    ? question.botResponse(CONFIG.USER_NAME || "there") 
                    : question.botResponse);
            
            if (question.emoji && !useFunResponse) {
                botReply += ` ${question.emoji}`;
            }
            
            await showBotMessage(botReply);
            
            setTimeout(() => {
                const extraEmotion = Math.random() > 0.5 ? EMOTIONS.LAUGHING : EMOTIONS.INLOVE;
                updateEmotion(extraEmotion);
            }, 500);
            
            setTimeout(() => {
                showSpecialCode(CONFIG.SPECIAL_CODES[CONFIG.CURRENT_QUESTION]);
                
                CONFIG.CURRENT_QUESTION++;
                
                if (CONFIG.CURRENT_QUESTION < CONFIG.QUESTIONS.length) {
                    setTimeout(() => {
                        updateEmotion(EMOTIONS.DEFAULT);
                        askNextQuestion();
                    }, 1500 + Math.random() * 1000);
                } else {
                    setTimeout(() => {
                        updateEmotion(EMOTIONS.BLOWING_KISS);
                        endChat();
                    }, 2000);
                }
            }, 800);
        }
    }, 1200 + Math.random() * 800);
    
    saveToGoogleSheets(response);
}

// Show User Message
function showUserMessage(text) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message user-message';
    
    messageDiv.innerHTML = `
        <div class="sender">${CONFIG.USER_NAME || 'YOU'}</div>
        <div class="message-content">${text}</div>
    `;
    
    elements.chatMessages.appendChild(messageDiv);
    scrollToBottom();
}

// Show Special Code
function showSpecialCode(code) {
    const funMessages = [
        "Token captured. Session stored. 🔐",
        "Data encrypted successfully. ✔️",
        "Binary payload recorded. 💾",
        "Access key required for decode. 🔑",
        "Secure packet saved to memory. 📦",
        "Checksum verified. No errors found. ✅",
        "Encrypted string generated. 🧬",
        "System flag registered. 🏷️",
        "Output logged to core memory. 🧠",
        "Decryption available to authorized user only. 🕶️"
    ];
    
    const codeDiv = document.createElement('div');
    codeDiv.className = 'code-message';
    codeDiv.innerHTML = `
        <div><strong>💌 Secret Code:</strong> ${code}</div>
        <div style="font-size: 0.8em; margin-top: 5px;">${funMessages[Math.floor(Math.random() * funMessages.length)]}</div>
    `;
    
    elements.chatMessages.appendChild(codeDiv);
    scrollToBottom();
}

// End Chat with FLIRTY celebration! - UPDATED WITH AI TRUTH
async function endChat() {
    showTypingIndicator();
    
    setTimeout(async () => {
        hideTypingIndicator();
        
        await showBotMessage("🎉 **ANALYSIS COMPLETE!** 🎉");
        await delay(1000);
        await showBotMessage(`Wow ${CONFIG.USER_NAME}, you're absolutely amazing! ✨`);
        await delay(1200);
        await showBotMessage("Keifer is going to be SO happy when he sees your answers! 🥰");
        await delay(1000);
        
        elements.messageInput.disabled = true;
        elements.sendBtn.disabled = true;
        elements.messageInput.placeholder = "Chat completed! You were amazing! 🌟";
        
        // ADD AI TRUTH AT THE END
        await showBotMessage("Hope you enjoyed my AI-generated questions! 😊");
        await delay(1000);
        await showBotMessage("Remember: Keifer had no idea what I was going to ask you! This was all me! 🤖");
        
        await delay(1200);
        
        setTimeout(() => {
            showThankYouModal();
        }, 1500);
    }, 2000);
}

// Show Thank You Modal
function showThankYouModal() {
    elements.binaryCodesList.innerHTML = '';
    
    CONFIG.SPECIAL_CODES.forEach((code, index) => {
        const codeDiv = document.createElement('div');
        codeDiv.className = 'code-item';
        codeDiv.innerHTML = `
            <div class="code-number">${index + 1}</div>
            <div>${code}</div>
        `;
        elements.binaryCodesList.appendChild(codeDiv);
    });
    
    elements.thankyouModal.classList.add('active');
}

function hideThankYouModal() {
    elements.thankyouModal.classList.remove('active');
}

function copySpecialCodes() {
    const codes = CONFIG.SPECIAL_CODES.map((code, index) => 
        `💌 Question ${index + 1}: ${code}`
    ).join('\n');
    
    const finalMessage = `✨ SECRET CODES FOR KEIFER ✨\n\n${codes}\n\nFrom: ${CONFIG.USER_NAME}\n\nShow Keifer to decrypt your romantic answers! 💕`;
    
    navigator.clipboard.writeText(finalMessage)
        .then(() => {
            alert('✨ All secret codes copied with love! 💕');
        })
        .catch(() => {
            alert('Please copy the codes manually. 💝');
        });
}

function finishChat() {
    hideThankYouModal();
    
    CONFIG.RESPONSES = [];
    CONFIG.CURRENT_QUESTION = 0;
    CONFIG.USER_NAME = "";
    CONFIG.NAME_COLLECTED = false;
    isCollectingName = false;
    updateEmotion(EMOTIONS.DEFAULT);
    
    elements.chatScreen.classList.remove('active');
    elements.welcomeScreen.classList.add('active');
    elements.passwordInput.value = '';
    elements.passwordInput.focus();
}

// Helper Functions
function updateProgress() {
    const progress = ((CONFIG.CURRENT_QUESTION + 1) / CONFIG.QUESTIONS.length) * 100;
    elements.progressText.textContent = `${CONFIG.CURRENT_QUESTION + 1}/${CONFIG.QUESTIONS.length}`;
    elements.progressFill.style.width = `${progress}%`;
}

function updateCharCount() {
    const length = elements.messageInput.value.length;
    elements.charCount.textContent = `${length}/300`;
    
    if (length > 280) {
        elements.charCount.className = 'char-count danger';
        if (length === 300) {
            showBotMessage("Maximum length reached! That's enough for now! 💝");
        }
    } else if (length > 250) {
        elements.charCount.className = 'char-count warning';
    } else {
        elements.charCount.className = 'char-count';
    }
}

function showTypingIndicator() {
    elements.typingIndicator.style.display = 'flex';
    scrollToBottom();
}

function hideTypingIndicator() {
    elements.typingIndicator.style.display = 'none';
}

function getCurrentTime() {
    const now = new Date();
    return now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}

function scrollToBottom() {
    setTimeout(() => {
        elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
    }, 100);
}

function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

// Google Sheets Integration - UPDATED WITH YOUR URL
function saveToGoogleSheets(response) {
    const SCRIPT_URL = "https://script.google.com/macros/s/AKfycbydqIm3wk2Nh-rQy5u8sTpYQHdx52yLHmMlqdmXj6Sq3NzhvR-dcjBWDofU5yix_QGUog/exec";
    
    // Prepare the data to send
    const data = {
        timestamp: response.timestamp,
        userName: response.userName,
        question: response.question,
        answer: response.answer,
        specialCode: response.specialCode,
        category: response.category,
        isBoring: response.isBoring
    };
    
    console.log('📤 Sending to Google Sheets:', data);
    
    // Send data to Google Sheets
    fetch(SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors', // Important for cross-origin requests
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify(data)
    }).then(() => {
        console.log('✅ Response saved to Google Sheets!', data);
        // Also log locally for backup
        console.log('💌 Local backup:', response);
        console.log(`📊 From ${response.userName || 'Someone special'}:`);
        console.log(`Q: ${response.question}`);
        console.log(`A: ${response.answer}`);
        console.log(`Code: ${response.specialCode}`);
        console.log(`Boring? ${response.isBoring ? 'Yes 😴' : 'No! 🌟'}`);
        console.log('---');
    }).catch(error => {
        console.log('❌ Error saving to Google Sheets:', error);
        // Still log locally if there's an error
        console.log('💌 Response saved (local backup):', response);
        console.log(`📊 From ${response.userName || 'Someone special'}:`);
        console.log(`Q: ${response.question}`);
        console.log(`A: ${response.answer}`);
        console.log(`Code: ${response.specialCode}`);
        console.log(`Boring? ${response.isBoring ? 'Yes 😴' : 'No! 🌟'}`);
        console.log('---');
    });
}

// Initialize
window.addEventListener('DOMContentLoaded', init);