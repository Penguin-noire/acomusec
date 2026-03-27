var menubtn = document.getElementById("menu");
var pop = document.querySelector(".popup");
var closepop = document.getElementById("close-pop");

menubtn.addEventListener('click',()=>{
    pop.style.display = "block";
});
closepop.addEventListener("click",()=>{
    pop.style.display = "none";

});

