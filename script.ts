// variables
let togglerBtn = document.querySelector(".tog") as HTMLButtonElement;
let currentTheme:string;
let html = document.documentElement as HTMLElement;

// toggler function

function toggle() {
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
}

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



