// Quiz Questions Database - Base Questions
const baseQuestions = [
    {
        question: "What does HTML stand for?",
        options: [
            "Hyper Text Markup Language",
            "Home Tool Markup Language",
            "Hyperlinks and Text Markup Language",
            "Hyperlinking Text Marking Language"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the text color?",
        options: [
            "text-color",
            "font-color",
            "color",
            "text-style"
        ],
        correct: 2
    },
    {
        question: "What is the correct syntax for referring to an external JavaScript file?",
        options: [
            "<script href='app.js'>",
            "<script name='app.js'>",
            "<script src='app.js'>",
            "<script file='app.js'>"
        ],
        correct: 2
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        options: [
            "<css>",
            "<style>",
            "<script>",
            "<styles>"
        ],
        correct: 1
    },
    {
        question: "Which programming language is known as the 'language of the web'?",
        options: [
            "Python",
            "Java",
            "JavaScript",
            "C++"
        ],
        correct: 2
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Cascading Style Sheets",
            "Creative Style Sheets",
            "Computer Style Sheets",
            "Colorful Style Sheets"
        ],
        correct: 0
    },
    {
        question: "Which HTML attribute is used to define inline styles?",
        options: [
            "class",
            "style",
            "styles",
            "font"
        ],
        correct: 1
    },
    {
        question: "How do you write a comment in JavaScript?",
        options: [
            "<!-- This is a comment -->",
            "/* This is a comment */",
            "// This is a comment",
            "Both B and C are correct"
        ],
        correct: 3
    },
    {
        question: "Which operator is used to assign a value to a variable in JavaScript?",
        options: [
            "x",
            "*",
            "=",
            "-"
        ],
        correct: 2
    },
    {
        question: "What is the correct HTML element for the largest heading?",
        options: [
            "<heading>",
            "<h6>",
            "<head>",
            "<h1>"
        ],
        correct: 3
    }
];

// Additional Questions Pool (untuk ditambahkan)
const additionalQuestionsPool = [
    {
        question: "Which method is used to add an element at the end of an array in JavaScript?",
        options: ["push()", "pop()", "shift()", "unshift()"],
        correct: 0
    },
    {
        question: "What is the purpose of the 'alt' attribute in an <img> tag?",
        options: [
            "To add animation to image",
            "To provide alternative text for the image",
            "To align the image",
            "To add a link to the image"
        ],
        correct: 1
    },
    {
        question: "Which CSS property controls the spacing between elements?",
        options: ["spacing", "margin", "padding", "Both margin and padding"],
        correct: 3
    },
    {
        question: "What does DOM stand for?",
        options: [
            "Document Object Model",
            "Data Object Model",
            "Document Oriented Model",
            "Digital Object Model"
        ],
        correct: 0
    },
    {
        question: "Which JavaScript method converts JSON data to a JavaScript object?",
        options: ["JSON.parse()", "JSON.stringify()", "JSON.convert()", "JSON.object()"],
        correct: 0
    },
    {
        question: "What is the correct way to declare a variable in JavaScript (ES6)?",
        options: ["var x = 10;", "let x = 10;", "const x = 10;", "All of the above"],
        correct: 3
    },
    {
        question: "Which HTML tag is used to create a hyperlink?",
        options: ["<link>", "<a>", "<href>", "<url>"],
        correct: 1
    },
    {
        question: "What is the box model in CSS?",
        options: [
            "A model for creating boxes",
            "Content, Padding, Border, Margin",
            "A JavaScript framework",
            "A design pattern"
        ],
        correct: 1
    },
    {
        question: "Which method is used to select an element by its ID in JavaScript?",
        options: [
            "getElementById()",
            "querySelector()",
            "getElement()",
            "selectById()"
        ],
        correct: 0
    },
    {
        question: "What is the purpose of the 'display: flex' property in CSS?",
        options: [
            "To hide elements",
            "To create flexible layouts",
            "To add animations",
            "To change colors"
        ],
        correct: 1
    },
    {
        question: "Which symbol is used for comments in CSS?",
        options: ["//", "/* */", "<!--  -->", "#"],
        correct: 1
    },
    {
        question: "What is the correct syntax to create a function in JavaScript?",
        options: [
            "function myFunction()",
            "create myFunction()",
            "def myFunction()",
            "function:myFunction()"
        ],
        correct: 0
    },
    {
        question: "Which HTML5 element is used for navigation links?",
        options: ["<navigation>", "<nav>", "<navigate>", "<menu>"],
        correct: 1
    },
    {
        question: "What does the 'typeof' operator do in JavaScript?",
        options: [
            "Changes the type of a variable",
            "Returns the type of a variable",
            "Creates a new type",
            "Compares two types"
        ],
        correct: 1
    },
    {
        question: "Which CSS property is used to change the font size?",
        options: ["text-size", "font-style", "font-size", "text-style"],
        correct: 2
    },
    {
        question: "What is an array in JavaScript?",
        options: [
            "A function",
            "A collection of elements",
            "A string",
            "An object with one property"
        ],
        correct: 1
    },
    {
        question: "Which attribute is used to uniquely identify an HTML element?",
        options: ["class", "id", "name", "key"],
        correct: 1
    },
    {
        question: "What is the purpose of 'addEventListener' in JavaScript?",
        options: [
            "To add CSS styles",
            "To attach an event handler to an element",
            "To create new elements",
            "To remove elements"
        ],
        correct: 1
    },
    {
        question: "Which CSS property is used to make text bold?",
        options: ["font-style", "text-weight", "font-weight", "text-bold"],
        correct: 2
    },
    {
        question: "What does '===' operator do in JavaScript?",
        options: [
            "Assignment",
            "Equality without type checking",
            "Strict equality with type checking",
            "Not equal"
        ],
        correct: 2
    },
    {
        question: "Which HTML tag is used to display a table?",
        options: ["<table>", "<tab>", "<tbl>", "<grid>"],
        correct: 0
    },
    {
        question: "What is the purpose of 'localStorage' in JavaScript?",
        options: [
            "To store files locally",
            "To store data in the browser",
            "To create local variables",
            "To connect to a database"
        ],
        correct: 1
    },
    {
        question: "Which CSS property is used to add space inside an element?",
        options: ["margin", "spacing", "padding", "border"],
        correct: 2
    },
    {
        question: "What is a callback function in JavaScript?",
        options: [
            "A function that calls back to the server",
            "A function passed as an argument to another function",
            "A function that returns a value",
            "A built-in JavaScript function"
        ],
        correct: 1
    },
    {
        question: "Which HTML attribute specifies an input field must be filled out?",
        options: ["validate", "required", "mandatory", "必须"],
        correct: 1
    },
    {
        question: "What does API stand for?",
        options: [
            "Application Programming Interface",
            "Advanced Programming Interface",
            "Application Process Integration",
            "Automated Programming Interface"
        ],
        correct: 0
    },
    {
        question: "Which CSS property is used to change the background color?",
        options: ["color", "bg-color", "background-color", "bgcolor"],
        correct: 2
    },
    {
        question: "What is the purpose of 'async' keyword in JavaScript?",
        options: [
            "To make code run faster",
            "To define asynchronous functions",
            "To add animations",
            "To create loops"
        ],
        correct: 1
    },
    {
        question: "Which HTML tag is used for line breaks?",
        options: ["<break>", "<lb>", "<br>", "<newline>"],
        correct: 2
    },
    {
        question: "What is the correct way to write an IF statement in JavaScript?",
        options: [
            "if i = 5",
            "if (i == 5)",
            "if i == 5 then",
            "if i = 5 then"
        ],
        correct: 1
    }
];

// Active quiz questions
let quizQuestions = [...baseQuestions];

// Quiz State
let currentQuestionIndex = 0;
let score = 0;
let selectedAnswer = null;

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // DOM Elements
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');
    const addQuestionsScreen = document.getElementById('add-questions-screen');

    const startBtn = document.getElementById('start-btn');
    const nextBtn = document.getElementById('next-btn');
    const restartBtn = document.getElementById('restart-btn');
    const addMoreBtn = document.getElementById('add-more-btn');
    const generateBtn = document.getElementById('generate-btn');
    const cancelBtn = document.getElementById('cancel-btn');

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const questionNumber = document.getElementById('question-number');
    const scoreDisplay = document.getElementById('score-display');
    const progressBar = document.getElementById('progress');

    const finalScore = document.getElementById('final-score');
    const totalQuestions = document.getElementById('total-questions');
    const percentage = document.getElementById('percentage');
    const resultMessage = document.getElementById('result-message');

    const questionCountInput = document.getElementById('question-count');
    const errorMessage = document.getElementById('error-message');

    // Event Listeners
    startBtn.addEventListener('click', startQuiz);
    nextBtn.addEventListener('click', handleNextQuestion);
    restartBtn.addEventListener('click', restartQuiz);
    addMoreBtn.addEventListener('click', showAddQuestionsScreen);
    generateBtn.addEventListener('click', generateMoreQuestions);
    cancelBtn.addEventListener('click', backToResults);

    // Initialize Quiz
    function startQuiz() {
        currentQuestionIndex = 0;
        score = 0;
        selectedAnswer = null;
        
        // Hide start screen and show quiz screen
        startScreen.classList.remove('active');
        quizScreen.classList.add('active');
        
        // Load first question
        loadQuestion();
    }

    // Load Question
    function loadQuestion() {
        selectedAnswer = null;
        nextBtn.disabled = true;
        
        const currentQuestion = quizQuestions[currentQuestionIndex];
        
        // Update question text
        questionText.textContent = currentQuestion.question;
        
        // Update question number
        questionNumber.textContent = `Question ${currentQuestionIndex + 1} of ${quizQuestions.length}`;
        
        // Update score display
        scoreDisplay.textContent = `Score: ${score}`;
        
        // Update progress bar
        const progress = ((currentQuestionIndex) / quizQuestions.length) * 100;
        progressBar.style.width = `${progress}%`;
        
        // Clear previous options
        optionsContainer.innerHTML = '';
    
        // Create option buttons
        currentQuestion.options.forEach((option, index) => {
            const optionBtn = document.createElement('button');
            optionBtn.classList.add('option');
            optionBtn.textContent = option;
            optionBtn.addEventListener('click', () => selectOption(index, optionBtn));
            optionsContainer.appendChild(optionBtn);
        });
    }

    // Select Option
    function selectOption(index, optionBtn) {
        // Remove previous selection
        const allOptions = document.querySelectorAll('.option');
        allOptions.forEach(opt => opt.classList.remove('selected'));
        
        // Mark current selection
        optionBtn.classList.add('selected');
        selectedAnswer = index;
        
        // Enable next button
        nextBtn.disabled = false;
    }

    // Handle Next Question
    function handleNextQuestion() {
        if (selectedAnswer === null) return;
        
        const currentQuestion = quizQuestions[currentQuestionIndex];
        const allOptions = document.querySelectorAll('.option');
        
        // Disable all options
        allOptions.forEach(opt => opt.classList.add('disabled'));
        
        // Check if answer is correct
        if (selectedAnswer === currentQuestion.correct) {
            score++;
            allOptions[selectedAnswer].classList.add('correct');
        } else {
            allOptions[selectedAnswer].classList.add('incorrect');
            allOptions[currentQuestion.correct].classList.add('correct');
        }
        
        // Update score display
        scoreDisplay.textContent = `Score: ${score}`;
        
        // Wait for animation, then move to next question or show results
        setTimeout(() => {
            currentQuestionIndex++;
            
            if (currentQuestionIndex < quizQuestions.length) {
                loadQuestion();
            } else {
                showResults();
            }
        }, 1500);
    }

    // Show Results
    function showResults() {
        // Hide quiz screen and show result screen
        quizScreen.classList.remove('active');
        resultScreen.classList.add('active');
        
        // Calculate percentage
        const percentageScore = Math.round((score / quizQuestions.length) * 100);
        
        // Update result display
        finalScore.textContent = score;
        totalQuestions.textContent = quizQuestions.length;
        percentage.textContent = `${percentageScore}%`;
        
        // Set result message based on score
        let message = '';
        if (percentageScore === 100) {
            message = "Perfect! You're a quiz master! 🌟";
        } else if (percentageScore >= 80) {
            message = "Excellent work! You did great! 🎉";
        } else if (percentageScore >= 60) {
            message = "Good job! Keep practicing! 👍";
        } else if (percentageScore >= 40) {
            message = "Not bad! There's room for improvement. 💪";
        } else {
            message = "Keep learning and try again! 📚";
        }
        
        resultMessage.textContent = message;
    }

// Back to Results
function backToResults() {
    addQuestionsScreen.classList.remove('active');
    resultScreen.classList.add('active');
}

// Generate More Questions
function generateMoreQuestions() {
    const count = parseInt(questionCountInput.value);
    
    // Validation
    if (isNaN(count) || count < 1) {
        errorMessage.textContent = 'Please enter a valid number (minimum 1)';
        return;
    }
    
    if (count > 20) {
        errorMessage.textContent = 'Maximum 20 questions per request';
        return;
    }
    
    // Check if we have enough questions in the pool
    const availableQuestions = additionalQuestionsPool.filter(q => 
        !quizQuestions.some(existing => existing.question === q.question)
    );
    
    if (availableQuestions.length === 0) {
        errorMessage.textContent = 'No more questions available!';
        return;
    }
    
    const questionsToAdd = Math.min(count, availableQuestions.length);
    
    // Shuffle and pick random questions
    const shuffled = availableQuestions.sort(() => Math.random() - 0.5);
    const newQuestions = shuffled.slice(0, questionsToAdd);
    
    // Add new questions to quiz
    quizQuestions.push(...newQuestions);
    
    // Clear error and show success message
    errorMessage.style.color = '#10b981';
    errorMessage.textContent = `Successfully added ${questionsToAdd} question(s)!`;
    
    // Continue quiz after a short delay
    setTimeout(() => {
        addQuestionsScreen.classList.remove('active');
        quizScreen.classList.add('active');
        loadQuestion();
        }, 1500);
    }

    // Restart Quiz
    function restartQuiz() {
        // Reset to base questions
        quizQuestions = [...baseQuestions];
        
        // Reset quiz state
        currentQuestionIndex = 0;
        score = 0;
        selectedAnswer = null;
        
        // Hide result screen and show start screen
        resultScreen.classList.remove('active');
        startScreen.classList.add('active');
        
        // Reset progress bar
        progressBar.style.width = '0%';
    }

    // Show Add Questions Screen
    function showAddQuestionsScreen() {
        resultScreen.classList.remove('active');
        addQuestionsScreen.classList.add('active');
        errorMessage.textContent = '';
        questionCountInput.value = 5;
    }

    // Back to Results
    function backToResults() {
        addQuestionsScreen.classList.remove('active');
        resultScreen.classList.add('active');
    }

    // Generate More Questions
    function generateMoreQuestions() {
        const count = parseInt(questionCountInput.value);
        
        // Validation
        if (isNaN(count) || count < 1) {
            errorMessage.textContent = 'Please enter a valid number (minimum 1)';
            return;
        }
        
        if (count > 20) {
            errorMessage.textContent = 'Maximum 20 questions per request';
            return;
        }
        
        // Check if we have enough questions in the pool
        const availableQuestions = additionalQuestionsPool.filter(q => 
            !quizQuestions.some(existing => existing.question === q.question)
        );
        
        if (availableQuestions.length === 0) {
            errorMessage.textContent = 'No more questions available!';
            return;
        }
        
        const questionsToAdd = Math.min(count, availableQuestions.length);
        
        // Shuffle and pick random questions
        const shuffled = availableQuestions.sort(() => Math.random() - 0.5);
        const newQuestions = shuffled.slice(0, questionsToAdd);
        
        // Add new questions to quiz
        quizQuestions.push(...newQuestions);
        
        // Clear error and show success message
        errorMessage.style.color = '#10b981';
        errorMessage.textContent = `Successfully added ${questionsToAdd} question(s)!`;
        
        // Continue quiz after a short delay
        setTimeout(() => {
            addQuestionsScreen.classList.remove('active');
            quizScreen.classList.add('active');
            loadQuestion();
        }, 1500);
    }

// Close DOMContentLoaded
});
