//Aryan Kansagara Project- Color Changer 

const buttons = document.querySelectorAll(".button");

const bg = document.querySelector("body");

buttons.forEach((button) => {
    button.addEventListener("click", (e) => {
        const t = e.target.id;
        if(t!=bg.style.backgroundColor){
            bg.style.backgroundColor = t;
        }
    });
});

