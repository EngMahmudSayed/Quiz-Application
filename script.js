let count = document.querySelector(".count span"),
    category = document.querySelector(".category span"),
    quizArea = document.querySelector(".quiz-area"),
    answersArea = document.querySelector(".answers-area"),
    submit = document.querySelector(".submit"),
    result = document.querySelector(".result"),
    bullets = document.querySelector(".bullets .spans"),
    counter = document.querySelector(".counter"),
    resultsContainer = document.querySelector(".result"),
    currentIndex = 0,
    counterInterval,
    rightAnswer = 0;


async function getData() {
    try {
        const response = await fetch("questions.json");
        if (!response.ok) {
            throw new Error(`Response status: ${response.status}`);
        }

        const result = await response.json();
        getQuestions(result); //result;

    } catch (error) {
        console.error(error.message);
    }
}
getData();
function getQuestions(data) {
    let questions = [];
    data.forEach((item) => {
        let answers = [];
        for (let key in item) {
            if (key !== "title" && key !== "right_answer") {
                answers.push(item[key]);
            }
        }
        questions.push({
            title: item.title,
            answers: answers.sort(() => Math.random() - 0.5)
        });
    });
    createBullets(questions.length);
    start(questions[currentIndex], questions.length);
    countdown(3, questions.length);
    submit.onclick = () => {
        let currentQuestionAnswer = data[currentIndex]["right_answer"],
            currentAnswer = answersArea.querySelector("input:checked").dataset.answer;

        if (currentAnswer === currentQuestionAnswer) {
            rightAnswer++;
        }
        currentIndex++;
        quizArea.innerHTML = "";
        answersArea.innerHTML = "";
        start(questions[currentIndex], questions.length);
        clearInterval(counterInterval);
        countdown(3, questions.length);
        handleBullets(questions.length);
        showResults(questions.length);
    }

}

function start(question, num) {
    if (currentIndex < num) {
        let h2 = document.createElement("h2");
        h2.textContent = question.title;
        quizArea.appendChild(h2);

        for (let i = 0; i < question.answers.length; i++) {
            let answer = document.createElement("div");
            answer.className = "answer";
            let input = document.createElement("input");
            input.type = "radio";
            input.name = "question";
            input.id = `answer-${i}`;
            input.dataset.answer = question.answers[i];
            if (i === 0) {
                input.checked = true;
            }
            answer.appendChild(input);
            let label = document.createElement("label");
            label.htmlFor = `answer-${i}`;
            label.textContent = question.answers[i];
            answer.appendChild(label);
            let br = document.createElement("br");
            answer.appendChild(br);
            answersArea.appendChild(answer);
        }
    }

}
function createBullets(num) {
    count.textContent = num;
    let span = document.createElement("span");
    for (let i = 0; i < num; i++) {
        let span = document.createElement("span");
        if (i === 0) {
            span.className = "active";
        }
        bullets.appendChild(span);
    }
}
function handleBullets(num) {
    let bullestSpan = document.querySelectorAll(".bullets .spans span");
    let arr = Array.from(bullestSpan);
    arr.forEach((span, index) => {
        if (index === currentIndex) {
            span.className = "active";
        }
    });
}
function countdown(duration, num) {
    if (currentIndex < num) {
        counterInterval = setInterval(() => {
            let minutes = parseInt(duration / 60),
                seconds = parseInt(duration % 60);
            minutes = minutes < 10 ? `0${minutes}` : minutes;
            seconds = seconds < 10 ? `0${seconds}` : seconds;
            counter.textContent = `${minutes}:${seconds}`;
            if (duration === 0) {
                clearInterval(counterInterval);
                submit.click();
            } else {
                duration--;
            }
        }, 1000);
    }
}
function showResults(num) {
    if (currentIndex === num) {
        let theResults;
        quizArea.remove();
        answersArea.remove();
        submit.remove();
        bullets.parentNode.remove();

        if (rightAnswer > num / 2 && rightAnswer < num) {
            theResults = `<span class="correct">Good</span>, ${rightAnswer} From ${num}`;
        } else if (rightAnswer === num) {
            theResults = `<span class="correct">Perfect</span>, All Answers Is Good`;
        } else {
            theResults = `<span class="wrong">Bad</span>, ${rightAnswer} From ${num}`;
        }
        resultsContainer.innerHTML = theResults;
        resultsContainer.style.padding = "10px";
        resultsContainer.style.backgroundColor = "white";
        resultsContainer.style.marginTop = "10px";
    }
}