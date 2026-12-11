// TODO 1 (Wednesday): make a variable called siteName on the line below.
const siteName = "Duck";

// TODO 2 (Thursday): make a variable called visitCount holding a number.
let visitCount = 10;
showNewLabel = false


// TODO 3 (Thursday): give visitCount a new, bigger number.


// TODO 4 (Thursday): make a variable called showNewLabel holding true or false.


// Don't change the lines below. They put your variables on the page.
// You'll learn how they work in Week 2 (Hero section).
document.querySelector(".logo").textContent = siteName;
document.querySelector(".visits").textContent = "Visits: " + visitCount;
document.querySelector(".new-label").hidden = !showNewLabel;
document.querySelector("h1").textContent = "Whats up?";


const heroTitle = document.querySelector("h1");
heroTitle.textContent = ` Hi welcome to this page`

let clickCount = 0;

function showMessage() {
    console.log("show message ran");
    clickCount = clickCount + 1;
    const showNewMessage = document.querySelector("#hero-message");
    showNewMessage.textContent = `You clicked ${clickCount} this amount of times `;
    console.log("show message ran");
function toggleMenu() {
    const herotitle = document.querySelector("main-nav");
    openMenu.classList.toggle("open")
    menuButton.addEventListener("run", openMenu)
}
    
 
    

console.log(clickCount);
}

function resetCount() {
    clickCount = 0;
    const resetMessage = document.querySelector ("#hero-message");
    resetMessage.textContent = "Count reset";
    console.log(clickCount)
}
   const resetButton = document.querySelector("#reset-button");
   resetButton.addEventListener("click", resetCount)
console.log("page loaded");
const heroMessage = document.querySelector("#hero-button");
heroMessage.addEventListener("click", showMessage)
menuButton.addEventListener("run", openMenu)

const menuButton = document.querySelector("#menu-button");