console.log("test console");
const welcome = document.querySelector("#welcome");
const welcomebtn = document.querySelector("#welcome-btn");

welcomebtn.addEventListener("click", function(){
    welcome.textContent = ("Welcome");
})

