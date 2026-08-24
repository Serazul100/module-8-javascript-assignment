// ============================================================
// MODULE 8 - JAVASCRIPT ASSIGNMENT
// ============================================================


// ============================================================
// TASK 1
// Change Text
// ============================================================

function changeHeading() {

    document.getElementById("headingText").innerText =
        "Hello JavaScript";
}


// ============================================================
// TASK 2
// Change Paragraph
// ============================================================

function changeParagraph() {

    document.getElementById("paragraphText").innerText =
        "I love JavaScript.";
}


// ============================================================
// TASK 3
// Show & Hide
// ============================================================

function showText() {

    document.getElementById("showHideText").style.display =
        "block";
}


function hideText() {

    document.getElementById("showHideText").style.display =
        "none";
}


// ============================================================
// TASK 4
// Change Background Color
// ============================================================

function changeBackground() {

    const box = document.getElementById("colorBox");

    box.style.backgroundColor = "#bfdbfe";
}


// ============================================================
// TASK 5
// Increase Number
// ============================================================

let increaseValue = 0;


function increaseNumber() {

    increaseValue++;

    document.getElementById("increaseNumber").innerText =
        increaseValue;
}


// ============================================================
// TASK 6
// Decrease Number
// ============================================================

let decreaseValue = 10;


function decreaseNumber() {

    decreaseValue--;

    document.getElementById("decreaseNumber").innerText =
        decreaseValue;
}


// ============================================================
// TASK 7
// Counter
// ============================================================

let counter = 0;


function increaseCounter() {

    counter++;

    updateCounter();
}


function decreaseCounter() {

    counter--;

    updateCounter();
}


function resetCounter() {

    counter = 0;

    updateCounter();
}


function updateCounter() {

    document.getElementById("counterValue").innerText =
        counter;
}


// ============================================================
// TASK 8
// Input Value Show
// ============================================================

function showName() {

    const name =
        document.getElementById("nameInput").value.trim();

    const output =
        document.getElementById("nameOutput");

    if (name === "") {

        output.innerText =
            "Please enter your name.";

        return;
    }

    output.innerText =
        "Hello " + name;
}


// ============================================================
// TASK 9
// Change Image
// ============================================================

let imageChanged = false;


function changeImage() {

    const image =
        document.getElementById("changeImage");

    if (imageChanged === false) {

        image.src =
            "https://picsum.photos/id/1015/500/300";

        imageChanged = true;

    } else {

        image.src =
            "https://picsum.photos/id/237/500/300";

        imageChanged = false;
    }
}


// ============================================================
// TASK 10
// Change Text Color
// ============================================================

let colorChanged = false;


function changeTextColor() {

    const text =
        document.getElementById("colorText");

    if (colorChanged === false) {

        text.style.color = "#2563eb";

        colorChanged = true;

    } else {

        text.style.color = "#dc2626";

        colorChanged = false;
    }
}


// ============================================================
// TASK 11
// Simple Login Check
// ============================================================

function loginCheck() {

    const username =
        document.getElementById("username").value.trim();

    const password =
        document.getElementById("password").value;

    const result =
        document.getElementById("loginResult");


    if (
        username === "admin" &&
        password === "1234"
    ) {

        result.innerText =
            "Login Successful";

        result.style.color = "#16a34a";

    } else {

        result.innerText =
            "Invalid Username or Password";

        result.style.color = "#dc2626";
    }
}


// ============================================================
// TASK 12
// Age Check
// ============================================================

function checkAge() {

    const age =
        Number(document.getElementById("ageInput").value);

    const result =
        document.getElementById("ageResult");


    if (age === 0 || isNaN(age)) {

        result.innerText =
            "Please enter your age.";

        result.style.color = "#dc2626";

        return;
    }


    if (age >= 18) {

        result.innerText =
            "You can vote.";

        result.style.color = "#16a34a";

    } else {

        result.innerText =
            "You cannot vote.";

        result.style.color = "#dc2626";
    }
}


// ============================================================
// TASK 13
// Add Two Numbers
// ============================================================

function addNumbers() {

    const firstNumber =
        Number(document.getElementById("numberOne").value);

    const secondNumber =
        Number(document.getElementById("numberTwo").value);


    const result =
        document.getElementById("sumResult");


    if (
        document.getElementById("numberOne").value === "" ||
        document.getElementById("numberTwo").value === ""
    ) {

        result.innerText =
            "Please enter both numbers.";

        return;
    }


    const sum =
        firstNumber + secondNumber;


    result.innerText =
        "Result = " + sum;
}


// ============================================================
// TASK 14
// Even or Odd
// ============================================================

function checkEvenOdd() {

    const input =
        document.getElementById("evenOddInput").value;


    const result =
        document.getElementById("evenOddResult");


    if (input === "") {

        result.innerText =
            "Please enter a number.";

        return;
    }


    const number =
        Number(input);


    if (number % 2 === 0) {

        result.innerText =
            number + " is Even";

        result.style.color = "#16a34a";

    } else {

        result.innerText =
            number + " is Odd";

        result.style.color = "#2563eb";
    }
}


// ============================================================
// TASK 15
// Simple To-Do List
// ============================================================

function addTodo() {

    const input =
        document.getElementById("todoInput");

    const task =
        input.value.trim();


    if (task === "") {

        alert("Please enter a task.");

        return;
    }


    const list =
        document.getElementById("todoList");


    const li =
        document.createElement("li");


    const span =
        document.createElement("span");


    span.innerText =
        task;


    const deleteButton =
        document.createElement("button");


    deleteButton.innerText =
        "Delete";


    deleteButton.className =
        "delete-btn";


    deleteButton.onclick =
        function () {

            li.remove();

        };


    li.appendChild(span);

    li.appendChild(deleteButton);

    list.appendChild(li);


    input.value = "";

    input.focus();
}


// ============================================================
// ENTER KEY SUPPORT FOR TODO
// ============================================================

document
    .getElementById("todoInput")
    .addEventListener("keydown", function(event) {

        if (event.key === "Enter") {

            addTodo();
        }

    });