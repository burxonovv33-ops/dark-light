let body = document.querySelector("body")
let mode = document.querySelector(".mode")
let toggle = document.querySelector(".toggle")
    navUl = document.querySelector(".nav_ul")

toggle.addEventListener("click", ()=>{
    navUl.classList.toggle("active")
    toggle.classList.toggle("active")
})


mode.addEventListener("click", function(){
    body.classList.toggle("active")
    mode.classList.toggle("active")
})