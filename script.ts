// variables
let togglerBtn = document.querySelector(".tog") as HTMLButtonElement;
let currentTheme:string;
let html = document.documentElement as HTMLElement;
let digitBtns  = document.querySelectorAll(".digit");
let input = document.querySelector("#screen") as HTMLInputElement;
let resetBtn = document.querySelector(".reset") as HTMLButtonElement;
let delBtn = document.querySelector(".del") as HTMLButtonElement;
let operators = document.querySelectorAll(".op");
let equalBtn = document.querySelector(".equal") as HTMLButtonElement;
let isInitial: boolean = true;
let firstOperand: number;
let op: string;
let nextOperand: number;

// theme switcher
togglerBtn.addEventListener("click", () => {
    if(getComputedStyle(togglerBtn).left === "4.25px") {
        togglerBtn.style.left = "35%";
        currentTheme = "light";
        html.setAttribute("data-theme", currentTheme);
    }else if(getComputedStyle(togglerBtn).left === "29.75px") {
        togglerBtn.style.left = "70%";
        currentTheme = "neon";
        html.setAttribute("data-theme", currentTheme);
    } else {
        togglerBtn.style.left = "5%";
        currentTheme = "dark";
        html.setAttribute("data-theme", currentTheme);
    }


// set theme in localstorage
localStorage.setItem("theme", currentTheme);

});

currentTheme = localStorage.getItem("theme") || "dark";

html.setAttribute("data-theme", currentTheme);

if(currentTheme === "dark") {
    togglerBtn.style.left = "5%";
}else if(currentTheme === "light") {
    togglerBtn.style.left = "35%";
}else {
    togglerBtn.style.left = "70%";
}

// append button clicks to screen

if(input.value === "") {
    input.value = "0"
}


digitBtns.forEach(digitBtn => {
    digitBtn.addEventListener("click", () => {
        if(isInitial) {
            input.value = digitBtn.textContent;
            isInitial = false;
        }else {
            input.value += digitBtn.textContent;
        }
    })
})


// delete digit
delBtn.addEventListener("click", () => {
    let newInput:string = String(input.value);
    let newInputArr:string[] = [...newInput];
    newInputArr.pop();
    newInput = newInputArr.join("");
    input.value = newInput;

    if(input.value === "") {
            input.value = "0"
    }
})

document.addEventListener("keydown", (e) => {
    if(e.key === "Delete") {
        let newInput:string = String(input.value);
        let newInputArr:string[] = [...newInput];
        newInputArr.pop();
        newInput = newInputArr.join("");
        input.value = newInput;

        if(input.value === "") {
            input.value = "0"
        }
    }
})



//reset entire input
function resetInput () {
    input.value = "";

    if(input.value === "") {
    input.value = "0"
    }
    isInitial = true;
}

resetBtn.addEventListener("click", resetInput);

// calculator operations

operators.forEach(operator => {
    operator.addEventListener("click", () => {
        firstOperand = Number(input.value);
        op = operator.id;
        resetInput();
    })
});


equalBtn.addEventListener("click", () => {
    nextOperand = Number(input.value);
    switch(op) {
        case "add":
            input.value = String(firstOperand + nextOperand);
            isInitial = true;
            break;
        case "sub":
            input.value = String(firstOperand - nextOperand);
            isInitial = true;
            break;
        case "div":
            input.value = String(firstOperand / nextOperand);
            isInitial = true;
            break;
        case "mul":
            input.value = String(firstOperand * nextOperand);
            isInitial = true;
            break;
    };
})
