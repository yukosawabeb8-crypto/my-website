// Tohoku University Japanese Language Program Level 3 - Express Yourself AI Chat System
// Updated for L3-2 completion

// L1-1 Express Yourself AI Chat System
class TohokuL11ExpressYourself {
    constructor() {
        this.currentQuestion = 0;
        this.conversationRound = 1; // 1回目か2回目の応答か
        this.questions = [
            {
                id: 1,
                japanese: "あなたの<ruby>国<rt>くに</rt></ruby>で<ruby>人気<rt>にんき</rt></ruby>がある<ruby>料理<rt>りょうり</rt></ruby>といえば、<ruby>何<rt>なん</rt></ruby>ですか。",
                english: "What would you say is a popular dish in your country?",
                targetExpression: "といえば",
                exampleAnswer: "日本で人気がある料理といえば、すしです。",
                checkPattern: /といえば/,
                successMessage: "「といえば」という表現（ひょうげん）、完璧（かんぺき）に使（つか）えていますね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『日本（にほん）で人気（にんき）がある料理（りょうり）といえば、すしです。』"
            },
            {
                id: 2,
                japanese: "あなたの<ruby>国<rt>くに</rt></ruby>に<ruby>旅行<rt>りょこう</rt></ruby>に<ruby>行<rt>い</rt></ruby>くなら、<ruby>何月<rt>なんがつ</rt></ruby>ぐらいがいいと<ruby>思<rt>おも</rt></ruby>いますか。",
                english: "If someone were to travel to your country, what month do you think would be good?",
                targetExpression: "なら",
                exampleAnswer: "私の国へ旅行に行くなら、5月がいいと思います。",
                checkPattern: /なら/,
                successMessage: "「なら」を使（つか）った条件（じょうけん）の表現（ひょうげん）、とても上手（じょうず）です！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『私（わたし）の国（くに）へ旅行（りょこう）に行（い）くなら、5月（がつ）がいいと思（おも）います。』"
            },
            {
                id: 3,
                japanese: "<ruby>仙台<rt>せんだい</rt></ruby>は、「<ruby>思<rt>おも</rt></ruby>ったとおり」のところでしたか。どうでしたか。",
                english: "Was Sendai what you expected it to be? How was it?",
                targetExpression: "とおり",
                exampleAnswer: "はい、思ったとおりでした。思ったとおり、いいところでした。",
                checkPattern: /とおり/,
                successMessage: "「思（おも）ったとおり」という表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『はい、思（おも）ったとおりでした。思（おも）ったとおり、いいところでした。』"
            }
        ];
    }

    init() {
        const startButton = document.getElementById('start-l1-1');
        if (startButton) {
            startButton.addEventListener('click', () => this.startChat());
        }
    }

    startChat() {
        const chatArea = document.getElementById('l1-1-chat');
        const startButton = document.getElementById('start-l1-1');
        
        if (chatArea && startButton) {
            chatArea.classList.remove('hidden');
            startButton.style.display = 'none';
            
            this.currentQuestion = 0;
            this.conversationRound = 1;
            
            chatArea.innerHTML = this.createChatInterface();
            this.showQuestion();
            this.setupEventListeners();
        }
    }

    createChatInterface() {
        return `
            <div class="space-y-4">
                <div id="l1-1-questions" class="space-y-4"></div>
                <div class="input-container bg-gray-50 p-4 rounded-lg">
                    <div class="flex gap-2">
                        <input type="text" id="l1-1-user-input" 
                               class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
                               placeholder="ここに答えを入力してください / Enter your answer here..."
                               maxlength="500">
                        <button id="l1-1-voice-btn" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                            <i class="fas fa-microphone"></i>
                        </button>
                        <button id="l1-1-send-btn" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
                <div class="flex justify-between mt-4">
                    <button id="l1-1-show-english" class="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full transition-colors">
                        Show English
                    </button>
                    <button id="l1-1-restart" class="text-sm bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded-full transition-colors">
                        やり直し / Restart
                    </button>
                </div>
            </div>
        `;
    }

    showQuestion() {
        const questionsDiv = document.getElementById('l1-1-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            const questionElement = this.createMessageElement(
                'AI先生 / AI Teacher', 
                question.japanese, 
                'ai'
            );
            questionsDiv.appendChild(questionElement);
            this.scrollToBottom();
        }
    }

    setupEventListeners() {
        const sendBtn = document.getElementById('l1-1-send-btn');
        const userInput = document.getElementById('l1-1-user-input');
        const voiceBtn = document.getElementById('l1-1-voice-btn');
        const showEnglishBtn = document.getElementById('l1-1-show-english');
        const restartBtn = document.getElementById('l1-1-restart');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.handleUserInput());
        }

        if (userInput) {
            userInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleUserInput();
                }
            });
        }

        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.startVoiceInput());
        }

        if (showEnglishBtn) {
            showEnglishBtn.addEventListener('click', () => this.toggleEnglish());
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restart());
        }
    }

    handleUserInput() {
        const userInput = document.getElementById('l1-1-user-input');
        const questionsDiv = document.getElementById('l1-1-questions');
        
        if (userInput && questionsDiv) {
            const userText = userInput.value.trim();
            if (userText) {
                // ユーザーの回答を表示
                const userMessage = this.createMessageElement('あなた / You', userText, 'user');
                questionsDiv.appendChild(userMessage);
                
                // AIの応答を生成
                this.generateAIResponse(userText);
                
                userInput.value = '';
                this.scrollToBottom();
            }
        }
    }

    generateAIResponse(userText) {
        const questionsDiv = document.getElementById('l1-1-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            let response = '';
            
            if (this.conversationRound === 1) {
                // 1回目の応答
                if (question.checkPattern.test(userText)) {
                    response = `そうですか。${question.successMessage} では、もう少し詳しく話してください。`;
                } else {
                    response = `そうですか。${question.failMessage} もう一度、詳しく教えてください。`;
                }
                this.conversationRound = 2;
            } else {
                // 2回目の応答（最終）
                response = `ありがとうございます！とても興味深いお話ですね。`;
                this.conversationRound = 1;
                this.currentQuestion++;
                
                // 次の質問があるかチェック
                if (this.currentQuestion < this.questions.length) {
                    setTimeout(() => {
                        this.showQuestion();
                    }, 1500);
                } else {
                    // 全ての質問が終了
                    setTimeout(() => {
                        const finalMessage = this.createMessageElement(
                            'AI先生 / AI Teacher', 
                            'お疲れ様でした！L1-1の練習が完了しました。すばらしい会話でした！<br><span class="text-sm text-gray-600">Great job! You have completed the L1-1 practice. That was a wonderful conversation!</span>', 
                            'ai'
                        );
                        questionsDiv.appendChild(finalMessage);
                        this.scrollToBottom();
                    }, 1500);
                }
            }
            
            // AIの応答を表示
            setTimeout(() => {
                const aiMessage = this.createMessageElement('AI先生 / AI Teacher', response, 'ai');
                questionsDiv.appendChild(aiMessage);
                this.scrollToBottom();
            }, 1000);
        }
    }

    startVoiceInput() {
        const voiceBtn = document.getElementById('l1-1-voice-btn');
        const userInput = document.getElementById('l1-1-user-input');
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.lang = 'ja-JP';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
                    voiceBtn.classList.add('voice-button-recording');
                }
            };
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (userInput) {
                    userInput.value = transcript;
                }
            };
            
            recognition.onend = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.onerror = (event) => {
                console.error('音声認識エラー:', event.error);
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.start();
        } else {
            alert('お使いのブラウザは音声認識に対応していません。');
        }
    }

    toggleEnglish() {
        const questionsDiv = document.getElementById('l1-1-questions');
        const showEnglishBtn = document.getElementById('l1-1-show-english');
        
        if (questionsDiv && showEnglishBtn) {
            const currentQuestion = this.questions[this.currentQuestion];
            if (currentQuestion && showEnglishBtn.textContent === 'Show English') {
                const englishMessage = this.createMessageElement(
                    'Translation', 
                    currentQuestion.english, 
                    'translation'
                );
                questionsDiv.appendChild(englishMessage);
                showEnglishBtn.textContent = 'Hide English';
                this.scrollToBottom();
            } else {
                const translations = questionsDiv.querySelectorAll('[data-type="translation"]');
                translations.forEach(trans => trans.remove());
                showEnglishBtn.textContent = 'Show English';
            }
        }
    }

    restart() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        
        const chatArea = document.getElementById('l1-1-chat');
        const startButton = document.getElementById('start-l1-1');
        
        if (chatArea && startButton) {
            chatArea.classList.add('hidden');
            startButton.style.display = 'block';
        }
    }

    createMessageElement(sender, content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message mb-4 ${type === 'user' ? 'text-right' : 'text-left'}`;
        if (type === 'translation') {
            messageDiv.setAttribute('data-type', 'translation');
        }
        
        const senderClass = type === 'user' ? 'bg-blue-600 text-white' : 
                           type === 'translation' ? 'bg-yellow-100 text-yellow-800' : 
                           'bg-gray-200 text-gray-800';
        const alignment = type === 'user' ? 'ml-auto' : 'mr-auto';
        
        messageDiv.innerHTML = `
            <div class="${senderClass} ${alignment} max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl rounded-lg px-4 py-3 shadow-sm">
                <div class="font-semibold text-sm mb-1">${sender}</div>
                <div class="text-sm leading-relaxed">${content}</div>
            </div>
        `;
        
        return messageDiv;
    }

    scrollToBottom() {
        setTimeout(() => {
            const chatArea = document.getElementById('l1-1-chat');
            if (chatArea) {
                chatArea.scrollTop = chatArea.scrollHeight;
            }
        }, 100);
    }
}

// L1-2 Express Yourself AI Chat System
class TohokuL12ExpressYourself {
    constructor() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        this.questions = [
            {
                id: 1,
                japanese: "<ruby>何<rt>なに</rt></ruby>がきっかけで、<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>しはじめたんですか。",
                english: "What was the trigger for you to start studying Japanese?",
                targetExpression: "がきっかけ",
                exampleAnswer: "子どもの頃、日本のアニメを見たのがきっかけです。",
                checkPattern: /がきっかけ/,
                successMessage: "「がきっかけ」という表現（ひょうげん）、完璧（かんぺき）に使（つか）えていますね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>子<rt>こ</rt></ruby>どもの<ruby>頃<rt>ころ</rt></ruby>、<ruby>日本<rt>にほん</rt></ruby>のアニメを<ruby>見<rt>み</rt></ruby>たのがきっかけです。』"
            },
            {
                id: 2,
                japanese: "どうして<ruby>日本<rt>にほん</rt></ruby>に<ruby>来<rt>き</rt></ruby>たんですか。",
                english: "Why did you come to Japan?",
                targetExpression: "ために",
                exampleAnswer: "東北大学に留学するために、来ました。",
                checkPattern: /ために/,
                successMessage: "「ために」を使（つか）った目的（もくてき）の表現（ひょうげん）、とても上手（じょうず）です！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>東北大学<rt>とうほくだいがく</rt></ruby>に<ruby>留学<rt>りゅうがく</rt></ruby>するために、<ruby>来<rt>き</rt></ruby>ました。』"
            },
            {
                id: 3,
                japanese: "<ruby>国<rt>くに</rt></ruby>へ<ruby>帰<rt>かえ</rt></ruby>るまでに、<ruby>何<rt>なに</rt></ruby>ができるようになりたいですか。",
                english: "What do you want to be able to do before returning to your country?",
                targetExpression: "ようになりたい",
                exampleAnswer: "友だちと日本語でたくさん話せるようになりたいです。",
                checkPattern: /ようになりたい/,
                successMessage: "「ようになりたい」という希望（きぼう）の表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>友<rt>とも</rt></ruby>だちと<ruby>日本語<rt>にほんご</rt></ruby>でたくさん<ruby>話<rt>はな</rt></ruby>せるようになりたいです。』"
            }
        ];
    }

    init() {
        const startButton = document.getElementById('start-l1-2');
        if (startButton) {
            startButton.addEventListener('click', () => this.startChat());
        }
    }

    startChat() {
        const chatArea = document.getElementById('l1-2-chat');
        const startButton = document.getElementById('start-l1-2');
        
        if (chatArea && startButton) {
            chatArea.classList.remove('hidden');
            startButton.style.display = 'none';
            
            this.currentQuestion = 0;
            this.conversationRound = 1;
            
            chatArea.innerHTML = this.createChatInterface();
            this.showQuestion();
            this.setupEventListeners();
        }
    }

    createChatInterface() {
        return `
            <div class="space-y-4">
                <div id="l1-2-questions" class="space-y-4"></div>
                <div class="input-container bg-gray-50 p-4 rounded-lg">
                    <div class="flex gap-2">
                        <input type="text" id="l1-2-user-input" 
                               class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
                               placeholder="ここに答えを入力してください / Enter your answer here..."
                               maxlength="500">
                        <button id="l1-2-voice-btn" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                            <i class="fas fa-microphone"></i>
                        </button>
                        <button id="l1-2-send-btn" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
                <div class="flex justify-between mt-4">
                    <button id="l1-2-show-english" class="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full transition-colors">
                        Show English
                    </button>
                    <button id="l1-2-restart" class="text-sm bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded-full transition-colors">
                        やり直し / Restart
                    </button>
                </div>
            </div>
        `;
    }

    showQuestion() {
        const questionsDiv = document.getElementById('l1-2-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            const questionElement = this.createMessageElement(
                'AI先生 / AI Teacher', 
                question.japanese, 
                'ai'
            );
            questionsDiv.appendChild(questionElement);
            this.scrollToBottom();
        }
    }

    setupEventListeners() {
        const sendBtn = document.getElementById('l1-2-send-btn');
        const userInput = document.getElementById('l1-2-user-input');
        const voiceBtn = document.getElementById('l1-2-voice-btn');
        const showEnglishBtn = document.getElementById('l1-2-show-english');
        const restartBtn = document.getElementById('l1-2-restart');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.handleUserInput());
        }

        if (userInput) {
            userInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleUserInput();
                }
            });
        }

        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.startVoiceInput());
        }

        if (showEnglishBtn) {
            showEnglishBtn.addEventListener('click', () => this.toggleEnglish());
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restart());
        }
    }

    handleUserInput() {
        const userInput = document.getElementById('l1-2-user-input');
        const questionsDiv = document.getElementById('l1-2-questions');
        
        if (userInput && questionsDiv) {
            const userText = userInput.value.trim();
            if (userText) {
                const userMessage = this.createMessageElement('あなた / You', userText, 'user');
                questionsDiv.appendChild(userMessage);
                
                this.generateAIResponse(userText);
                
                userInput.value = '';
                this.scrollToBottom();
            }
        }
    }

    generateAIResponse(userText) {
        const questionsDiv = document.getElementById('l1-2-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            let response = '';
            
            if (this.conversationRound === 1) {
                if (question.checkPattern.test(userText)) {
                    response = `そうですか。${question.successMessage} では、もう少し詳しく話してください。`;
                } else {
                    response = `そうですか。${question.failMessage} もう一度、詳しく教えてください。`;
                }
                this.conversationRound = 2;
            } else {
                response = `ありがとうございます！とても興味深いお話ですね。`;
                this.conversationRound = 1;
                this.currentQuestion++;
                
                if (this.currentQuestion < this.questions.length) {
                    setTimeout(() => {
                        this.showQuestion();
                    }, 1500);
                } else {
                    setTimeout(() => {
                        const finalMessage = this.createMessageElement(
                            'AI先生 / AI Teacher', 
                            'お疲れ様でした！L1-2の練習が完了しました。すばらしい会話でした！<br><span class="text-sm text-gray-600">Great job! You have completed the L1-2 practice. That was a wonderful conversation!</span>', 
                            'ai'
                        );
                        questionsDiv.appendChild(finalMessage);
                        this.scrollToBottom();
                    }, 1500);
                }
            }
            
            setTimeout(() => {
                const aiMessage = this.createMessageElement('AI先生 / AI Teacher', response, 'ai');
                questionsDiv.appendChild(aiMessage);
                this.scrollToBottom();
            }, 1000);
        }
    }

    startVoiceInput() {
        const voiceBtn = document.getElementById('l1-2-voice-btn');
        const userInput = document.getElementById('l1-2-user-input');
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.lang = 'ja-JP';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
                    voiceBtn.classList.add('voice-button-recording');
                }
            };
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (userInput) {
                    userInput.value = transcript;
                }
            };
            
            recognition.onend = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.onerror = (event) => {
                console.error('音声認識エラー:', event.error);
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.start();
        } else {
            alert('お使いのブラウザは音声認識に対応していません。');
        }
    }

    toggleEnglish() {
        const questionsDiv = document.getElementById('l1-2-questions');
        const showEnglishBtn = document.getElementById('l1-2-show-english');
        
        if (questionsDiv && showEnglishBtn) {
            const currentQuestion = this.questions[this.currentQuestion];
            if (currentQuestion && showEnglishBtn.textContent === 'Show English') {
                const englishMessage = this.createMessageElement(
                    'Translation', 
                    currentQuestion.english, 
                    'translation'
                );
                questionsDiv.appendChild(englishMessage);
                showEnglishBtn.textContent = 'Hide English';
                this.scrollToBottom();
            } else {
                const translations = questionsDiv.querySelectorAll('[data-type="translation"]');
                translations.forEach(trans => trans.remove());
                showEnglishBtn.textContent = 'Show English';
            }
        }
    }

    restart() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        
        const chatArea = document.getElementById('l1-2-chat');
        const startButton = document.getElementById('start-l1-2');
        
        if (chatArea && startButton) {
            chatArea.classList.add('hidden');
            startButton.style.display = 'block';
        }
    }

    createMessageElement(sender, content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message mb-4 ${type === 'user' ? 'text-right' : 'text-left'}`;
        if (type === 'translation') {
            messageDiv.setAttribute('data-type', 'translation');
        }
        
        const senderClass = type === 'user' ? 'bg-blue-600 text-white' : 
                           type === 'translation' ? 'bg-yellow-100 text-yellow-800' : 
                           'bg-gray-200 text-gray-800';
        const alignment = type === 'user' ? 'ml-auto' : 'mr-auto';
        
        messageDiv.innerHTML = `
            <div class="${senderClass} ${alignment} max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl rounded-lg px-4 py-3 shadow-sm">
                <div class="font-semibold text-sm mb-1">${sender}</div>
                <div class="text-sm leading-relaxed">${content}</div>
            </div>
        `;
        
        return messageDiv;
    }

    scrollToBottom() {
        setTimeout(() => {
            const chatArea = document.getElementById('l1-2-chat');
            if (chatArea) {
                chatArea.scrollTop = chatArea.scrollHeight;
            }
        }, 100);
    }
}

// L2-1 Express Yourself AI Chat System
class TohokuL21ExpressYourself {
    constructor() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        this.questions = [
            {
                id: 1,
                japanese: "あなたの<ruby>国<rt>くに</rt></ruby>のけいざいはこれからよくなっていくと<ruby>思<rt>おも</rt></ruby>いますか、わるくなっていくと<ruby>思<rt>おも</rt></ruby>いますか。",
                english: "Do you think your country's economy will get better or worse from now on?",
                targetExpression: "ていく",
                exampleAnswer: "よくなっていくと思います。",
                checkPattern: /ていく/,
                successMessage: "「ていく」を使（つか）った変化（へんか）の表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『よくなっていくと<ruby>思<rt>おも</rt></ruby>います。』"
            },
            {
                id: 2,
                japanese: "500<ruby>円<rt>えん</rt></ruby>しかなかったら、お<ruby>昼<rt>ひる</rt></ruby>ごはんに<ruby>何<rt>なに</rt></ruby>を<ruby>食<rt>た</rt></ruby>べますか。",
                english: "If you only had 500 yen, what would you eat for lunch?",
                targetExpression: "しか",
                exampleAnswer: "おにぎりを食べます。",
                checkPattern: /しか/,
                successMessage: "「しか」を使（つか）った限定（げんてい）の表現（ひょうげん）、とても上手（じょうず）です！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『おにぎりを<ruby>食<rt>た</rt></ruby>べます。』"
            },
            {
                id: 3,
                japanese: "<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>のために、<ruby>何<rt>なに</rt></ruby>かしていることがありますか。",
                english: "Is there anything you are doing for your Japanese studies?",
                targetExpression: "ことにしている",
                exampleAnswer: "毎日新しいことばをおぼえることにしています。",
                checkPattern: /ことにしている/,
                successMessage: "「ことにしている」という習慣（しゅうかん）の表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>毎日<rt>まいにち</rt></ruby><ruby>新<rt>あたら</rt></ruby>しいことばをおぼえることにしています。』"
            }
        ];
    }

    init() {
        const startButton = document.getElementById('start-l2-1');
        if (startButton) {
            startButton.addEventListener('click', () => this.startChat());
        }
    }

    startChat() {
        const chatArea = document.getElementById('l2-1-chat');
        const startButton = document.getElementById('start-l2-1');
        
        if (chatArea && startButton) {
            chatArea.classList.remove('hidden');
            startButton.style.display = 'none';
            
            this.currentQuestion = 0;
            this.conversationRound = 1;
            
            chatArea.innerHTML = this.createChatInterface();
            this.showQuestion();
            this.setupEventListeners();
        }
    }

    createChatInterface() {
        return `
            <div class="space-y-4">
                <div id="l2-1-questions" class="space-y-4"></div>
                <div class="input-container bg-gray-50 p-4 rounded-lg">
                    <div class="flex gap-2">
                        <input type="text" id="l2-1-user-input" 
                               class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
                               placeholder="ここに答えを入力してください / Enter your answer here..."
                               maxlength="500">
                        <button id="l2-1-voice-btn" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                            <i class="fas fa-microphone"></i>
                        </button>
                        <button id="l2-1-send-btn" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
                <div class="flex justify-between mt-4">
                    <button id="l2-1-show-english" class="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full transition-colors">
                        Show English
                    </button>
                    <button id="l2-1-restart" class="text-sm bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded-full transition-colors">
                        やり直し / Restart
                    </button>
                </div>
            </div>
        `;
    }

    showQuestion() {
        const questionsDiv = document.getElementById('l2-1-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            const questionElement = this.createMessageElement(
                'AI先生 / AI Teacher', 
                question.japanese, 
                'ai'
            );
            questionsDiv.appendChild(questionElement);
            this.scrollToBottom();
        }
    }

    setupEventListeners() {
        const sendBtn = document.getElementById('l2-1-send-btn');
        const userInput = document.getElementById('l2-1-user-input');
        const voiceBtn = document.getElementById('l2-1-voice-btn');
        const showEnglishBtn = document.getElementById('l2-1-show-english');
        const restartBtn = document.getElementById('l2-1-restart');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.handleUserInput());
        }

        if (userInput) {
            userInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleUserInput();
                }
            });
        }

        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.startVoiceInput());
        }

        if (showEnglishBtn) {
            showEnglishBtn.addEventListener('click', () => this.toggleEnglish());
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restart());
        }
    }

    handleUserInput() {
        const userInput = document.getElementById('l2-1-user-input');
        const questionsDiv = document.getElementById('l2-1-questions');
        
        if (userInput && questionsDiv) {
            const userText = userInput.value.trim();
            if (userText) {
                const userMessage = this.createMessageElement('あなた / You', userText, 'user');
                questionsDiv.appendChild(userMessage);
                
                this.generateAIResponse(userText);
                
                userInput.value = '';
                this.scrollToBottom();
            }
        }
    }

    generateAIResponse(userText) {
        const questionsDiv = document.getElementById('l2-1-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            let response = '';
            
            if (this.conversationRound === 1) {
                if (question.checkPattern.test(userText)) {
                    response = `そうですか。${question.successMessage} では、もう少し詳しく話してください。`;
                } else {
                    response = `そうですか。${question.failMessage} もう一度、詳しく教えてください。`;
                }
                this.conversationRound = 2;
            } else {
                response = `ありがとうございます！とても興味深いお話ですね。`;
                this.conversationRound = 1;
                this.currentQuestion++;
                
                if (this.currentQuestion < this.questions.length) {
                    setTimeout(() => {
                        this.showQuestion();
                    }, 1500);
                } else {
                    setTimeout(() => {
                        const finalMessage = this.createMessageElement(
                            'AI先生 / AI Teacher', 
                            'お疲れ様でした！L2-1の練習が完了しました。すばらしい会話でした！<br><span class="text-sm text-gray-600">Great job! You have completed the L2-1 practice. That was a wonderful conversation!</span>', 
                            'ai'
                        );
                        questionsDiv.appendChild(finalMessage);
                        this.scrollToBottom();
                    }, 1500);
                }
            }
            
            setTimeout(() => {
                const aiMessage = this.createMessageElement('AI先生 / AI Teacher', response, 'ai');
                questionsDiv.appendChild(aiMessage);
                this.scrollToBottom();
            }, 1000);
        }
    }

    startVoiceInput() {
        const voiceBtn = document.getElementById('l2-1-voice-btn');
        const userInput = document.getElementById('l2-1-user-input');
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.lang = 'ja-JP';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
                    voiceBtn.classList.add('voice-button-recording');
                }
            };
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (userInput) {
                    userInput.value = transcript;
                }
            };
            
            recognition.onend = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.onerror = (event) => {
                console.error('音声認識エラー:', event.error);
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.start();
        } else {
            alert('お使いのブラウザは音声認識に対応していません。');
        }
    }

    toggleEnglish() {
        const questionsDiv = document.getElementById('l2-1-questions');
        const showEnglishBtn = document.getElementById('l2-1-show-english');
        
        if (questionsDiv && showEnglishBtn) {
            const currentQuestion = this.questions[this.currentQuestion];
            if (currentQuestion && showEnglishBtn.textContent === 'Show English') {
                const englishMessage = this.createMessageElement(
                    'Translation', 
                    currentQuestion.english, 
                    'translation'
                );
                questionsDiv.appendChild(englishMessage);
                showEnglishBtn.textContent = 'Hide English';
                this.scrollToBottom();
            } else {
                const translations = questionsDiv.querySelectorAll('[data-type="translation"]');
                translations.forEach(trans => trans.remove());
                showEnglishBtn.textContent = 'Show English';
            }
        }
    }

    restart() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        
        const chatArea = document.getElementById('l2-1-chat');
        const startButton = document.getElementById('start-l2-1');
        
        if (chatArea && startButton) {
            chatArea.classList.add('hidden');
            startButton.style.display = 'block';
        }
    }

    createMessageElement(sender, content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message mb-4 ${type === 'user' ? 'text-right' : 'text-left'}`;
        if (type === 'translation') {
            messageDiv.setAttribute('data-type', 'translation');
        }
        
        const senderClass = type === 'user' ? 'bg-blue-600 text-white' : 
                           type === 'translation' ? 'bg-yellow-100 text-yellow-800' : 
                           'bg-gray-200 text-gray-800';
        const alignment = type === 'user' ? 'ml-auto' : 'mr-auto';
        
        messageDiv.innerHTML = `
            <div class="${senderClass} ${alignment} max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl rounded-lg px-4 py-3 shadow-sm">
                <div class="font-semibold text-sm mb-1">${sender}</div>
                <div class="text-sm leading-relaxed">${content}</div>
            </div>
        `;
        
        return messageDiv;
    }

    scrollToBottom() {
        setTimeout(() => {
            const chatArea = document.getElementById('l2-1-chat');
            if (chatArea) {
                chatArea.scrollTop = chatArea.scrollHeight;
            }
        }, 100);
    }
}

// L2-2 Express Yourself AI Chat System
class TohokuL22ExpressYourself {
    constructor() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        this.questions = [
            {
                id: 1,
                japanese: "あなたが<ruby>気<rt>き</rt></ruby>にいっているものは<ruby>何<rt>なん</rt></ruby>ですか。",
                english: "What do you like/are fond of?",
                targetExpression: "が気にいっている",
                exampleAnswer: "このかばんです。仙台で買いました。",
                checkPattern: /が気に[いい入]っている/,
                successMessage: "「が気（き）にいっている」という表現（ひょうげん）、完璧（かんぺき）に使（つか）えていますね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『このかばんです。<ruby>仙台<rt>せんだい</rt></ruby>で<ruby>買<rt>か</rt></ruby>いました。』"
            },
            {
                id: 2,
                japanese: "<ruby>大<rt>おお</rt></ruby>きければ<ruby>大<rt>おお</rt></ruby>きいほどいいものは<ruby>何<rt>なん</rt></ruby>ですか。",
                english: "What is something that is better the bigger it is?",
                targetExpression: "ば〜ほど",
                exampleAnswer: "メロンパンです。大好きですから。",
                checkPattern: /(れば|えば|べば).*ほど/,
                successMessage: "「ば〜ほど」を使（つか）った比例（ひれい）の表現（ひょうげん）、とても上手（じょうず）です！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『メロンパンです。<ruby>大好<rt>だいす</rt></ruby>きですから。』"
            },
            {
                id: 3,
                japanese: "「まるで<ruby>日本人<rt>にほんじん</rt></ruby>のようだ」と<ruby>思<rt>おも</rt></ruby>う<ruby>人<rt>ひと</rt></ruby>はどんな<ruby>人<rt>ひと</rt></ruby>ですか。",
                english: "What kind of person do you think is 'just like a Japanese person'?",
                targetExpression: "まるで〜のようだ",
                exampleAnswer: "日本語が上手な人です。",
                checkPattern: /まるで.*のよう/,
                successMessage: "「まるで〜のようだ」という比喩（ひゆ）の表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>日本語<rt>にほんご</rt></ruby>が<ruby>上手<rt>じょうず</rt></ruby>な<ruby>人<rt>ひと</rt></ruby>です。』"
            }
        ];
    }

    init() {
        const startButton = document.getElementById('start-l2-2');
        if (startButton) {
            startButton.addEventListener('click', () => this.startChat());
        }
    }

    startChat() {
        const chatArea = document.getElementById('l2-2-chat');
        const startButton = document.getElementById('start-l2-2');
        
        if (chatArea && startButton) {
            chatArea.classList.remove('hidden');
            startButton.style.display = 'none';
            
            this.currentQuestion = 0;
            this.conversationRound = 1;
            
            chatArea.innerHTML = this.createChatInterface();
            this.showQuestion();
            this.setupEventListeners();
        }
    }

    createChatInterface() {
        return `
            <div class="space-y-4">
                <div id="l2-2-questions" class="space-y-4"></div>
                <div class="input-container bg-gray-50 p-4 rounded-lg">
                    <div class="flex gap-2">
                        <input type="text" id="l2-2-user-input" 
                               class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
                               placeholder="ここに答えを入力してください / Enter your answer here..."
                               maxlength="500">
                        <button id="l2-2-voice-btn" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                            <i class="fas fa-microphone"></i>
                        </button>
                        <button id="l2-2-send-btn" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
                <div class="flex justify-between mt-4">
                    <button id="l2-2-show-english" class="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full transition-colors">
                        Show English
                    </button>
                    <button id="l2-2-restart" class="text-sm bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded-full transition-colors">
                        やり直し / Restart
                    </button>
                </div>
            </div>
        `;
    }

    showQuestion() {
        const questionsDiv = document.getElementById('l2-2-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            const questionElement = this.createMessageElement(
                'AI先生 / AI Teacher', 
                question.japanese, 
                'ai'
            );
            questionsDiv.appendChild(questionElement);
            this.scrollToBottom();
        }
    }

    setupEventListeners() {
        const sendBtn = document.getElementById('l2-2-send-btn');
        const userInput = document.getElementById('l2-2-user-input');
        const voiceBtn = document.getElementById('l2-2-voice-btn');
        const showEnglishBtn = document.getElementById('l2-2-show-english');
        const restartBtn = document.getElementById('l2-2-restart');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.handleUserInput());
        }

        if (userInput) {
            userInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleUserInput();
                }
            });
        }

        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.startVoiceInput());
        }

        if (showEnglishBtn) {
            showEnglishBtn.addEventListener('click', () => this.toggleEnglish());
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restart());
        }
    }

    handleUserInput() {
        const userInput = document.getElementById('l2-2-user-input');
        const questionsDiv = document.getElementById('l2-2-questions');
        
        if (userInput && questionsDiv) {
            const userText = userInput.value.trim();
            if (userText) {
                const userMessage = this.createMessageElement('あなた / You', userText, 'user');
                questionsDiv.appendChild(userMessage);
                
                this.generateAIResponse(userText);
                
                userInput.value = '';
                this.scrollToBottom();
            }
        }
    }

    generateAIResponse(userText) {
        const questionsDiv = document.getElementById('l2-2-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            let response = '';
            
            if (this.conversationRound === 1) {
                if (question.checkPattern.test(userText)) {
                    response = `そうですか。${question.successMessage} では、もう少し詳しく話してください。`;
                } else {
                    response = `そうですか。${question.failMessage} もう一度、詳しく教えてください。`;
                }
                this.conversationRound = 2;
            } else {
                response = `ありがとうございます！とても興味深いお話ですね。`;
                this.conversationRound = 1;
                this.currentQuestion++;
                
                if (this.currentQuestion < this.questions.length) {
                    setTimeout(() => {
                        this.showQuestion();
                    }, 1500);
                } else {
                    setTimeout(() => {
                        const finalMessage = this.createMessageElement(
                            'AI先生 / AI Teacher', 
                            'お疲れ様でした！L2-2の練習が完了しました。すばらしい会話でした！<br><span class="text-sm text-gray-600">Great job! You have completed the L2-2 practice. That was a wonderful conversation!</span>', 
                            'ai'
                        );
                        questionsDiv.appendChild(finalMessage);
                        this.scrollToBottom();
                    }, 1500);
                }
            }
            
            setTimeout(() => {
                const aiMessage = this.createMessageElement('AI先生 / AI Teacher', response, 'ai');
                questionsDiv.appendChild(aiMessage);
                this.scrollToBottom();
            }, 1000);
        }
    }

    startVoiceInput() {
        const voiceBtn = document.getElementById('l2-2-voice-btn');
        const userInput = document.getElementById('l2-2-user-input');
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.lang = 'ja-JP';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
                    voiceBtn.classList.add('voice-button-recording');
                }
            };
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (userInput) {
                    userInput.value = transcript;
                }
            };
            
            recognition.onend = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.onerror = (event) => {
                console.error('音声認識エラー:', event.error);
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.start();
        } else {
            alert('お使いのブラウザは音声認識に対応していません。');
        }
    }

    toggleEnglish() {
        const questionsDiv = document.getElementById('l2-2-questions');
        const showEnglishBtn = document.getElementById('l2-2-show-english');
        
        if (questionsDiv && showEnglishBtn) {
            const currentQuestion = this.questions[this.currentQuestion];
            if (currentQuestion && showEnglishBtn.textContent === 'Show English') {
                const englishMessage = this.createMessageElement(
                    'Translation', 
                    currentQuestion.english, 
                    'translation'
                );
                questionsDiv.appendChild(englishMessage);
                showEnglishBtn.textContent = 'Hide English';
                this.scrollToBottom();
            } else {
                const translations = questionsDiv.querySelectorAll('[data-type="translation"]');
                translations.forEach(trans => trans.remove());
                showEnglishBtn.textContent = 'Show English';
            }
        }
    }

    restart() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        
        const chatArea = document.getElementById('l2-2-chat');
        const startButton = document.getElementById('start-l2-2');
        
        if (chatArea && startButton) {
            chatArea.classList.add('hidden');
            startButton.style.display = 'block';
        }
    }

    createMessageElement(sender, content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message mb-4 ${type === 'user' ? 'text-right' : 'text-left'}`;
        if (type === 'translation') {
            messageDiv.setAttribute('data-type', 'translation');
        }
        
        const senderClass = type === 'user' ? 'bg-blue-600 text-white' : 
                           type === 'translation' ? 'bg-yellow-100 text-yellow-800' : 
                           'bg-gray-200 text-gray-800';
        const alignment = type === 'user' ? 'ml-auto' : 'mr-auto';
        
        messageDiv.innerHTML = `
            <div class="${senderClass} ${alignment} max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl rounded-lg px-4 py-3 shadow-sm">
                <div class="font-semibold text-sm mb-1">${sender}</div>
                <div class="text-sm leading-relaxed">${content}</div>
            </div>
        `;
        
        return messageDiv;
    }

    scrollToBottom() {
        setTimeout(() => {
            const chatArea = document.getElementById('l2-2-chat');
            if (chatArea) {
                chatArea.scrollTop = chatArea.scrollHeight;
            }
        }, 100);
    }
}

// L3-1 Express Yourself AI Chat System
class TohokuL31ExpressYourself {
    constructor() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        this.questions = [
            {
                id: 1,
                japanese: "<ruby>留学<rt>りゅうがく</rt></ruby>しているうちにやってみたいことは<ruby>何<rt>なん</rt></ruby>ですか。",
                english: "What do you want to try while studying abroad?",
                targetExpression: "うちに",
                exampleAnswer: "着物を着てみたいです。",
                checkPattern: /うちに/,
                successMessage: "「うちに」を使（つか）った時間（じかん）の表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>着物<rt>きもの</rt></ruby>を<ruby>着<rt>き</rt></ruby>てみたいです。』"
            },
            {
                id: 2,
                japanese: "<ruby>仙台<rt>せんだい</rt></ruby>で「<ruby>何<rt>なに</rt></ruby>と<ruby>言<rt>い</rt></ruby>ってもおいしいもの」と<ruby>言<rt>い</rt></ruby>えば？",
                english: "What would you say is definitely delicious in Sendai?",
                targetExpression: "何と言っても",
                exampleAnswer: "何と言っても、ラーメンがいちばんおいしいです。",
                checkPattern: /何と言っても/,
                successMessage: "「何（なに）と言（い）っても」という強調（きょうちょう）の表現（ひょうげん）、とても上手（じょうず）です！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>何<rt>なに</rt></ruby>と<ruby>言<rt>い</rt></ruby>っても、ラーメンがいちばんおいしいです。』"
            },
            {
                id: 3,
                japanese: "あなたにとって、いちばん<ruby>大切<rt>たいせつ</rt></ruby>なものは<ruby>何<rt>なん</rt></ruby>ですか。",
                english: "What is the most important thing for you?",
                targetExpression: "にとって",
                exampleAnswer: "私にとって、いちばん大切なものは家族です。",
                checkPattern: /にとって/,
                successMessage: "「にとって」という立場（たちば）の表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>私<rt>わたし</rt></ruby>にとって、いちばん<ruby>大切<rt>たいせつ</rt></ruby>なものは<ruby>家族<rt>かぞく</rt></ruby>です。』"
            }
        ];
    }

    init() {
        const startButton = document.getElementById('start-l3-1');
        if (startButton) {
            startButton.addEventListener('click', () => this.startChat());
        }
    }

    startChat() {
        const chatArea = document.getElementById('l3-1-chat');
        const startButton = document.getElementById('start-l3-1');
        
        if (chatArea && startButton) {
            chatArea.classList.remove('hidden');
            startButton.style.display = 'none';
            
            this.currentQuestion = 0;
            this.conversationRound = 1;
            
            chatArea.innerHTML = this.createChatInterface();
            this.showQuestion();
            this.setupEventListeners();
        }
    }

    createChatInterface() {
        return `
            <div class="space-y-4">
                <div id="l3-1-questions" class="space-y-4"></div>
                <div class="input-container bg-gray-50 p-4 rounded-lg">
                    <div class="flex gap-2">
                        <input type="text" id="l3-1-user-input" 
                               class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
                               placeholder="ここに答えを入力してください / Enter your answer here..."
                               maxlength="500">
                        <button id="l3-1-voice-btn" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                            <i class="fas fa-microphone"></i>
                        </button>
                        <button id="l3-1-send-btn" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
                <div class="flex justify-between mt-4">
                    <button id="l3-1-show-english" class="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full transition-colors">
                        Show English
                    </button>
                    <button id="l3-1-restart" class="text-sm bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded-full transition-colors">
                        やり直し / Restart
                    </button>
                </div>
            </div>
        `;
    }

    showQuestion() {
        const questionsDiv = document.getElementById('l3-1-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            const questionElement = this.createMessageElement(
                'AI先生 / AI Teacher', 
                question.japanese, 
                'ai'
            );
            questionsDiv.appendChild(questionElement);
            this.scrollToBottom();
        }
    }

    setupEventListeners() {
        const sendBtn = document.getElementById('l3-1-send-btn');
        const userInput = document.getElementById('l3-1-user-input');
        const voiceBtn = document.getElementById('l3-1-voice-btn');
        const showEnglishBtn = document.getElementById('l3-1-show-english');
        const restartBtn = document.getElementById('l3-1-restart');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.handleUserInput());
        }

        if (userInput) {
            userInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleUserInput();
                }
            });
        }

        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.startVoiceInput());
        }

        if (showEnglishBtn) {
            showEnglishBtn.addEventListener('click', () => this.toggleEnglish());
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restart());
        }
    }

    handleUserInput() {
        const userInput = document.getElementById('l3-1-user-input');
        const questionsDiv = document.getElementById('l3-1-questions');
        
        if (userInput && questionsDiv) {
            const userText = userInput.value.trim();
            if (userText) {
                const userMessage = this.createMessageElement('あなた / You', userText, 'user');
                questionsDiv.appendChild(userMessage);
                
                this.generateAIResponse(userText);
                
                userInput.value = '';
                this.scrollToBottom();
            }
        }
    }

    generateAIResponse(userText) {
        const questionsDiv = document.getElementById('l3-1-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            let response = '';
            
            if (this.conversationRound === 1) {
                if (question.checkPattern.test(userText)) {
                    response = `そうですか。${question.successMessage} では、もう少し詳しく話してください。`;
                } else {
                    response = `そうですか。${question.failMessage} もう一度、詳しく教えてください。`;
                }
                this.conversationRound = 2;
            } else {
                response = `ありがとうございます！とても興味深いお話ですね。`;
                this.conversationRound = 1;
                this.currentQuestion++;
                
                if (this.currentQuestion < this.questions.length) {
                    setTimeout(() => {
                        this.showQuestion();
                    }, 1500);
                } else {
                    setTimeout(() => {
                        const finalMessage = this.createMessageElement(
                            'AI先生 / AI Teacher', 
                            'お疲れ様でした！L3-1の練習が完了しました。すばらしい会話でした！<br><span class="text-sm text-gray-600">Great job! You have completed the L3-1 practice. That was a wonderful conversation!</span>', 
                            'ai'
                        );
                        questionsDiv.appendChild(finalMessage);
                        this.scrollToBottom();
                    }, 1500);
                }
            }
            
            setTimeout(() => {
                const aiMessage = this.createMessageElement('AI先生 / AI Teacher', response, 'ai');
                questionsDiv.appendChild(aiMessage);
                this.scrollToBottom();
            }, 1000);
        }
    }

    startVoiceInput() {
        const voiceBtn = document.getElementById('l3-1-voice-btn');
        const userInput = document.getElementById('l3-1-user-input');
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.lang = 'ja-JP';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
                    voiceBtn.classList.add('voice-button-recording');
                }
            };
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (userInput) {
                    userInput.value = transcript;
                }
            };
            
            recognition.onend = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.onerror = (event) => {
                console.error('音声認識エラー:', event.error);
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.start();
        } else {
            alert('お使いのブラウザは音声認識に対応していません。');
        }
    }

    toggleEnglish() {
        const questionsDiv = document.getElementById('l3-1-questions');
        const showEnglishBtn = document.getElementById('l3-1-show-english');
        
        if (questionsDiv && showEnglishBtn) {
            const currentQuestion = this.questions[this.currentQuestion];
            if (currentQuestion && showEnglishBtn.textContent === 'Show English') {
                const englishMessage = this.createMessageElement(
                    'Translation', 
                    currentQuestion.english, 
                    'translation'
                );
                questionsDiv.appendChild(englishMessage);
                showEnglishBtn.textContent = 'Hide English';
                this.scrollToBottom();
            } else {
                const translations = questionsDiv.querySelectorAll('[data-type="translation"]');
                translations.forEach(trans => trans.remove());
                showEnglishBtn.textContent = 'Show English';
            }
        }
    }

    restart() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        
        const chatArea = document.getElementById('l3-1-chat');
        const startButton = document.getElementById('start-l3-1');
        
        if (chatArea && startButton) {
            chatArea.classList.add('hidden');
            startButton.style.display = 'block';
        }
    }

    createMessageElement(sender, content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message mb-4 ${type === 'user' ? 'text-right' : 'text-left'}`;
        if (type === 'translation') {
            messageDiv.setAttribute('data-type', 'translation');
        }
        
        const senderClass = type === 'user' ? 'bg-blue-600 text-white' : 
                           type === 'translation' ? 'bg-yellow-100 text-yellow-800' : 
                           'bg-gray-200 text-gray-800';
        const alignment = type === 'user' ? 'ml-auto' : 'mr-auto';
        
        messageDiv.innerHTML = `
            <div class="${senderClass} ${alignment} max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl rounded-lg px-4 py-3 shadow-sm">
                <div class="font-semibold text-sm mb-1">${sender}</div>
                <div class="text-sm leading-relaxed">${content}</div>
            </div>
        `;
        
        return messageDiv;
    }

    scrollToBottom() {
        setTimeout(() => {
            const chatArea = document.getElementById('l3-1-chat');
            if (chatArea) {
                chatArea.scrollTop = chatArea.scrollHeight;
            }
        }, 100);
    }
}

// L3-2 Express Yourself AI Chat System (Final Lesson)
class TohokuL32ExpressYourself {
    constructor() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        this.questions = [
            {
                id: 1,
                japanese: "しょうらいのために、あなたは<ruby>今<rt>いま</rt></ruby>、<ruby>何<rt>なに</rt></ruby>をするべきだと<ruby>思<rt>おも</rt></ruby>いますか。",
                english: "What do you think you should do now for your future?",
                targetExpression: "べきだ",
                exampleAnswer: "専門の勉強をがんばるべきだと思います。",
                checkPattern: /べきだ/,
                successMessage: "「べきだ」を使（つか）った義務（ぎむ）・当然（とうぜん）の表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>専門<rt>せんもん</rt></ruby>の<ruby>勉強<rt>べんきょう</rt></ruby>をがんばるべきだと<ruby>思<rt>おも</rt></ruby>います。』"
            },
            {
                id: 2,
                japanese: "「お<ruby>金持<rt>かねも</rt></ruby>ちだからといって、かならずしも<ruby>幸<rt>しあわ</rt></ruby>せとはかぎらない」と<ruby>思<rt>おも</rt></ruby>いますか。",
                english: "Do you think that 'just because someone is rich doesn't necessarily mean they are happy'?",
                targetExpression: "とは限らない",
                exampleAnswer: "はい、そう思います。",
                checkPattern: /とは[かぎ限]らない/,
                successMessage: "「とは限（かぎ）らない」という否定（ひてい）の表現（ひょうげん）、とても上手（じょうず）です！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『はい、そう<ruby>思<rt>おも</rt></ruby>います。』"
            },
            {
                id: 3,
                japanese: "<ruby>日本語<rt>にほんご</rt></ruby>を<ruby>勉強<rt>べんきょう</rt></ruby>するのに<ruby>役<rt>やく</rt></ruby>に<ruby>立<rt>た</rt></ruby>つものは<ruby>何<rt>なん</rt></ruby>ですか。",
                english: "What is useful for studying Japanese?",
                targetExpression: "のに",
                exampleAnswer: "日本語の映画です。",
                checkPattern: /のに/,
                successMessage: "「のに」を使（つか）った表現（ひょうげん）、完璧（かんぺき）ですね！",
                failMessage: "いい答（こた）えですね。例（れい）のように話（はな）してみましょう。『<ruby>日本語<rt>にほんご</rt></ruby>の<ruby>映画<rt>えいが</rt></ruby>です。』",
                isOptional: true // 質問３の答えは、「のに」が入っていなくても、OKです。自然な応答だけしてください。
            }
        ];
    }

    init() {
        const startButton = document.getElementById('start-l3-2');
        if (startButton) {
            startButton.addEventListener('click', () => this.startChat());
        }
    }

    startChat() {
        const chatArea = document.getElementById('l3-2-chat');
        const startButton = document.getElementById('start-l3-2');
        
        if (chatArea && startButton) {
            chatArea.classList.remove('hidden');
            startButton.style.display = 'none';
            
            this.currentQuestion = 0;
            this.conversationRound = 1;
            
            chatArea.innerHTML = this.createChatInterface();
            this.showQuestion();
            this.setupEventListeners();
        }
    }

    createChatInterface() {
        return `
            <div class="space-y-4">
                <div id="l3-2-questions" class="space-y-4"></div>
                <div class="input-container bg-gray-50 p-4 rounded-lg">
                    <div class="flex gap-2">
                        <input type="text" id="l3-2-user-input" 
                               class="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" 
                               placeholder="ここに答えを入力してください / Enter your answer here..."
                               maxlength="500">
                        <button id="l3-2-voice-btn" class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
                            <i class="fas fa-microphone"></i>
                        </button>
                        <button id="l3-2-send-btn" class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
                            <i class="fas fa-paper-plane"></i>
                        </button>
                    </div>
                </div>
                <div class="flex justify-between mt-4">
                    <button id="l3-2-show-english" class="text-sm bg-gray-200 hover:bg-gray-300 px-3 py-1 rounded-full transition-colors">
                        Show English
                    </button>
                    <button id="l3-2-restart" class="text-sm bg-gray-600 hover:bg-gray-700 text-white px-3 py-1 rounded-full transition-colors">
                        やり直し / Restart
                    </button>
                </div>
            </div>
        `;
    }

    showQuestion() {
        const questionsDiv = document.getElementById('l3-2-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            const questionElement = this.createMessageElement(
                'AI先生 / AI Teacher', 
                question.japanese, 
                'ai'
            );
            questionsDiv.appendChild(questionElement);
            this.scrollToBottom();
        }
    }

    setupEventListeners() {
        const sendBtn = document.getElementById('l3-2-send-btn');
        const userInput = document.getElementById('l3-2-user-input');
        const voiceBtn = document.getElementById('l3-2-voice-btn');
        const showEnglishBtn = document.getElementById('l3-2-show-english');
        const restartBtn = document.getElementById('l3-2-restart');

        if (sendBtn) {
            sendBtn.addEventListener('click', () => this.handleUserInput());
        }

        if (userInput) {
            userInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    this.handleUserInput();
                }
            });
        }

        if (voiceBtn) {
            voiceBtn.addEventListener('click', () => this.startVoiceInput());
        }

        if (showEnglishBtn) {
            showEnglishBtn.addEventListener('click', () => this.toggleEnglish());
        }

        if (restartBtn) {
            restartBtn.addEventListener('click', () => this.restart());
        }
    }

    handleUserInput() {
        const userInput = document.getElementById('l3-2-user-input');
        const questionsDiv = document.getElementById('l3-2-questions');
        
        if (userInput && questionsDiv) {
            const userText = userInput.value.trim();
            if (userText) {
                const userMessage = this.createMessageElement('あなた / You', userText, 'user');
                questionsDiv.appendChild(userMessage);
                
                this.generateAIResponse(userText);
                
                userInput.value = '';
                this.scrollToBottom();
            }
        }
    }

    generateAIResponse(userText) {
        const questionsDiv = document.getElementById('l3-2-questions');
        const question = this.questions[this.currentQuestion];
        
        if (questionsDiv && question) {
            let response = '';
            
            if (this.conversationRound === 1) {
                // 質問3の場合は特別な処理（のにがなくてもOK）
                if (question.isOptional) {
                    // 質問3は「のに」がなくても自然な応答だけする
                    response = `そうですか。とても興味深いお話ですね。では、もう少し詳しく話してください。`;
                } else {
                    // 通常の処理
                    if (question.checkPattern.test(userText)) {
                        response = `そうですか。${question.successMessage} では、もう少し詳しく話してください。`;
                    } else {
                        response = `そうですか。${question.failMessage} もう一度、詳しく教えてください。`;
                    }
                }
                this.conversationRound = 2;
            } else {
                response = `ありがとうございます！とても興味深いお話ですね。`;
                this.conversationRound = 1;
                this.currentQuestion++;
                
                if (this.currentQuestion < this.questions.length) {
                    setTimeout(() => {
                        this.showQuestion();
                    }, 1500);
                } else {
                    setTimeout(() => {
                        const finalMessage = this.createMessageElement(
                            'AI先生 / AI Teacher', 
                            '🎉 お疲れ様でした！L3-2の練習が完了しました。<br>これで東北大学レベル3の全てのレッスンが完了です！<br>すばらしい会話でした！<br><br><span class="text-sm text-gray-600">🎉 Congratulations! You have completed the L3-2 practice.<br>You have now finished all lessons of Tohoku University Level 3!<br>That was a wonderful conversation!</span>', 
                            'ai'
                        );
                        questionsDiv.appendChild(finalMessage);
                        this.scrollToBottom();
                    }, 1500);
                }
            }
            
            setTimeout(() => {
                const aiMessage = this.createMessageElement('AI先生 / AI Teacher', response, 'ai');
                questionsDiv.appendChild(aiMessage);
                this.scrollToBottom();
            }, 1000);
        }
    }

    startVoiceInput() {
        const voiceBtn = document.getElementById('l3-2-voice-btn');
        const userInput = document.getElementById('l3-2-user-input');
        
        if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
            const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
            const recognition = new SpeechRecognition();
            
            recognition.lang = 'ja-JP';
            recognition.continuous = false;
            recognition.interimResults = false;
            
            recognition.onstart = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-stop"></i>';
                    voiceBtn.classList.add('voice-button-recording');
                }
            };
            
            recognition.onresult = (event) => {
                const transcript = event.results[0][0].transcript;
                if (userInput) {
                    userInput.value = transcript;
                }
            };
            
            recognition.onend = () => {
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.onerror = (event) => {
                console.error('音声認識エラー:', event.error);
                if (voiceBtn) {
                    voiceBtn.innerHTML = '<i class="fas fa-microphone"></i>';
                    voiceBtn.classList.remove('voice-button-recording');
                }
            };
            
            recognition.start();
        } else {
            alert('お使いのブラウザは音声認識に対応していません。');
        }
    }

    toggleEnglish() {
        const questionsDiv = document.getElementById('l3-2-questions');
        const showEnglishBtn = document.getElementById('l3-2-show-english');
        
        if (questionsDiv && showEnglishBtn) {
            const currentQuestion = this.questions[this.currentQuestion];
            if (currentQuestion && showEnglishBtn.textContent === 'Show English') {
                const englishMessage = this.createMessageElement(
                    'Translation', 
                    currentQuestion.english, 
                    'translation'
                );
                questionsDiv.appendChild(englishMessage);
                showEnglishBtn.textContent = 'Hide English';
                this.scrollToBottom();
            } else {
                const translations = questionsDiv.querySelectorAll('[data-type="translation"]');
                translations.forEach(trans => trans.remove());
                showEnglishBtn.textContent = 'Show English';
            }
        }
    }

    restart() {
        this.currentQuestion = 0;
        this.conversationRound = 1;
        
        const chatArea = document.getElementById('l3-2-chat');
        const startButton = document.getElementById('start-l3-2');
        
        if (chatArea && startButton) {
            chatArea.classList.add('hidden');
            startButton.style.display = 'block';
        }
    }

    createMessageElement(sender, content, type) {
        const messageDiv = document.createElement('div');
        messageDiv.className = `message mb-4 ${type === 'user' ? 'text-right' : 'text-left'}`;
        if (type === 'translation') {
            messageDiv.setAttribute('data-type', 'translation');
        }
        
        const senderClass = type === 'user' ? 'bg-blue-600 text-white' : 
                           type === 'translation' ? 'bg-yellow-100 text-yellow-800' : 
                           'bg-gray-200 text-gray-800';
        const alignment = type === 'user' ? 'ml-auto' : 'mr-auto';
        
        messageDiv.innerHTML = `
            <div class="${senderClass} ${alignment} max-w-xs md:max-w-md lg:max-w-lg xl:max-w-xl rounded-lg px-4 py-3 shadow-sm">
                <div class="font-semibold text-sm mb-1">${sender}</div>
                <div class="text-sm leading-relaxed">${content}</div>
            </div>
        `;
        
        return messageDiv;
    }

    scrollToBottom() {
        setTimeout(() => {
            const chatArea = document.getElementById('l3-2-chat');
            if (chatArea) {
                chatArea.scrollTop = chatArea.scrollHeight;
            }
        }, 100);
    }
}

// Initialize the application - Updated for L3-2 completion
document.addEventListener('DOMContentLoaded', function() {
    const l1_1_chat = new TohokuL11ExpressYourself();
    l1_1_chat.init();
    
    const l1_2_chat = new TohokuL12ExpressYourself();
    l1_2_chat.init();
    
    const l2_1_chat = new TohokuL21ExpressYourself();
    l2_1_chat.init();
    
    const l2_2_chat = new TohokuL22ExpressYourself();
    l2_2_chat.init();
    
    const l3_1_chat = new TohokuL31ExpressYourself();
    l3_1_chat.init();
    
    const l3_2_chat = new TohokuL32ExpressYourself();
    l3_2_chat.init();
    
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
});