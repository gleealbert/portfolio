let header = document.getElementById('header');
let nav_btn = document.querySelector("#nav-container");
let logo = document.querySelector("#logo-container");
let menu = document.querySelector("#menu");
let close_btn = document.querySelector("#close");


window.addEventListener("scroll", scrolled)

function scrolled(){
    if(window.scrollY > 50){
        header.classList.add("scrolled");
        logo.classList.add('isCrolled');
        nav_btn.classList.add('isCrolled');

    }else{
        header.classList.remove("scrolled");
        logo.classList.remove('isCrolled');
    }
}

menu.addEventListener("click", ()=>{
    nav_btn.style.display="block"
})

close_btn.addEventListener("click", ()=>{
    nav_btn.style.display="none"
})
function screenSize(){
    if(window.screen.width >= 520){
        nav_btn.style.display="block"
    }
}

screenSize();