let number1, number2, answer, score;
let question = 1;
let attempt = 1;
const TOTAL_QUESTIONS = 10;
const TOTAL_ATTEMPTS = 3;
let math = "add";
let difficulty = "easy";
let i;

// Find all audio elements.
const audioElements = document.querySelectorAll("audio");
const audio = {
    error: null,
    success: null,
};
const clickySounds = [];
// Add all the audio elements to the audio object or to clickSound
i = 0;
while (i < audioElements.length) {
    const audioElement = audioElements[i];
    const id = audioElement.id;

    if (id === "error") {
        audio.error = audioElement;
    } else if (id === "success") {
        audio.success = audioElement;
    } else {
        clickySounds.push(audioElement);
    }
    i++;
}
// Find all button elements.
const allButtons = document.querySelectorAll("button");

// Find Little Proffessor buttons.
const calcButtons = document.querySelectorAll(".buttons button");

// Find all elements of the display.
const displayElements = document.querySelectorAll(".display span");
const display = makeObjectUsingList(displayElements);
console.log("display", display);

// Find all elements of the sidebar.
const sidebarElements = document.querySelectorAll(".sidebar-element");
const sidebar = makeObjectUsingList(sidebarElements);
console.log("sidebar", sidebar);

//
// HELPER FUNTION
//

//Returns a new object with properties set to the IDs of the given elements/
function makeObjectUsingList(list) {
    const container = {};
    i = 0;
    while (i < list.length) {
        const item = list[i];
        container[item.id] = item;
        i++;
    }
    return container;
}

// Hide all display elements.
function hideAllDisplayElements() {
    i = 0;
    while (i < displayElements.length) {
        hide(displayElements[i]);
        i++;
    }
}

// Disable all Little Profeessor buttons.
function disableCalcButtons() {
    i = 0;
    while (i < calcButtons.length) {
        calcButtons[i].disabled = true;
        i++;
    }
}

// Enable all Little Professor buttons.
function enableClacButtons() {
    i = 0;
    while (i < calcButtons.length) {
        calcButtons[i].disabled = false;
        i++;
    }
}

// Returns a whole number between the given low and high numbers.
function randomInteger(low, high) {
    return Math.floor(low + Math.random() * (high - low + 1));
}

// Hides an element by adding the "hide" class to it.
function hide(element) {
    element.classList.add("hide");
}

// Show an element by removing the "hide" class from it.
function show(element) {
    element.classList.remove("hide");
}

//
// EVENT LISTENERS
//

function changeSettings(event) {
    console.log("event", event, event.target.value);
    if (event.target.name === "operator") {
        math = event.target.value
    }
    if (event.target.name === "difficulty") {
        difficulty = event.target.value
    }
}

function pressButton(event) {
    let button = event.target;
    let buttonText = button.textContent;


    if (buttonText === "C") {
        display.guess.textContent = "";
        enableClacButtons();
        hide(display.wrong);
    } else if (buttonText === "GO") {
        answerQuestion();
    } else {
        if(display.guess.textContent === "0") {
            display.guess.textContent = buttonText;
        } else {
        display.guess.textContent = display.guess.textContent + buttonText;
        }
    }
}

function playRandomClick() {
    const randomNumber = Math.floor(clickySounds.length * Math.random());
    const item = clickySounds[randomNumber];
    item.play();
}

//
// GANE MECHANICS
//

function answerQuestion() {
    if (display.guess.textContent === "") {
        return;
    }


    let guess = Number.parseInt(display.guess.textContent);
    if (guess === answer) {
        // If we are correct!
        if (attempt === 1) {
            score++;
            sidebar.score.textContent = score;
        }
        hide(display.try);
        show(display.correct);
        disableCalcButtons();
        sidebar.nextButton.disabled = false;
        question++;
        audio.success.play();


    } else {
        //If we guess wrong!
        attempt++;
        show(display.wrong);
        audio.error.play();

        if (attempt > TOTAL_ATTEMPTS) {
            hide(display.try);
            show(display.answer);
            show(display.correct);
            sidebar.nextButton.disabled = false;
            disableCalcButtons();
            question++;
        } else {
            show(display.try);
            disableCalcButtons();
            const clearButton = document.getElementById('clear')
            clearButton.disabled = false;
        }
    }
    if (question > TOTAL_QUESTIONS) {
        // Swap forms.
        hide(sidebar.nextForm);
        show(sidebar.startForm);
    }
}

function startGame() {
    hide(sidebar.startForm);
    show(sidebar.nextForm);

    // Restart score and question number.
    score = 0;
    sidebar.score.textContent = score;
    question = 1;
    hide(sidebar.win);

    nextQuestion();
}

function nextQuestion() {
    attempt = 1;
    sidebar.question.textContent = question;
    display.guess.textContent = "";
    hideAllDisplayElements();
    sidebar.nextButton.disabled = true;

    // Use the difficulty to determine random numer ranges.
    let low = 0;
    let high = 10;
    if (difficulty === "medium") {
        low = 10;
        high = 50;
    }
    if (difficulty === "hard") {
        low = 20;
        high = 100;
    }

    // Generate a math question.
    if (math === "add") {
        number1 = randomInteger(low, high);
        number2 = randomInteger(low, high);
        answer = number1 + number2;
    }
    if (math === "subtract") {
        number1 = randomInteger(low, high);
        number2 = randomInteger(low, high);
        if (number1 > number2) {
            let oldNumber1 = number1;
            number1 = number2;
            number2 = oldNumber1;
        }
        answer = number1 - number2;
    }
    if (math === "multiply") {
        number1 = randomInteger(low, high);
        number2 = randomInteger(low, high);
        answer = number1 * number2;
    }
    if (math === "divide") {
        number2 = randomInteger(low, high);
        answer = randomInteger(low, high);
        number1 = number2 * answer;

    }

    // Display the math problem.
    display.number1.textContent = number1;
    display.number2.textContent = number2;
    display.answer.textContent = answer;

    show(display.number1);
    show(display[math]);
    show(display.number2);
    show(display.equal);
    show(display.guess);
    enableClacButtons();
}

//
// LOAD GAME
//

function setup() {
    // Add event listeners to buttons.
    i = 0;
    while (i < allButtons.length) {
        let button = allButtons[i];

        // Make all buttons make a clicking sound.
        button.addEventListener("click", playRandomClick);


        // Add additional actions to start and next buttons.
        if (button.id === "startButton") {
            button.addEventListener("click", startGame);
        }
        if (button.id === "nextButton") {
            button.addEventListener("click", nextQuestion)
        }
        i++;
    }

    i = 0;
    while (i < calcButtons.length) {
        calcButtons[i].addEventListener("click", pressButton);
        i++;
    }

    sidebar.startForm.addEventListener("change", changeSettings);

    hideAllDisplayElements();
    disableCalcButtons();

    // Setup sidebar
    hide(sidebar.win);
    hide(sidebar.nextForm);
}
setup();