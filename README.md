# Frontend Mentor - Calculator app solution

This is a solution to the [Calculator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/calculator-app-9lteq5N29). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
  - [AI Collaboration](#ai-collaboration)
- [Author](#author)

**Note: Delete this note and update the table of contents based on what sections you keep.**

## Overview

### The challenge

Users should be able to:

- See the size of the elements adjust based on their device's screen size
- Perform mathmatical operations like addition, subtraction, multiplication, and division
- Adjust the color theme based on their preference
- **Bonus**: Have their initial theme preference checked using `prefers-color-scheme` and have any additional changes saved in the browser

### Screenshot

![](./images/Screenshot_20261221_064046.png)
![](./images/Screenshot_20261221_064114.png)
![](./images/Screenshot_20261221_064127.png)



### Links

- Solution URL: [Add solution URL here](https://your-solution-url.com)
- Live Site URL: [Add live site URL here](https://your-live-site-url.com)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- TypeScript
- tsc compiling
- typescript arrays and string and number manupulations

### What I learned

- Key Inputs

```ts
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
```

- Array and string manupulation
```ts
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
```
### Continued development

- The themes could be improved upon
- The responsivness also needs improvement
- As of now the calculator only performs dual calculation, improvement to be done to make it multi calculation



### AI Collaboration

-CHATGpt particularly helped me remember stuff in css and html i had forgotten and helped me think through some difficult parts of the js logic

## Author

- Website - [Add your name here](https://www.your-site.com)
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)
