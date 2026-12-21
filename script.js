console.log("test console");
const welcome = document.querySelector("#welcome");
const welcomebtn = document.querySelector("#welcome-btn");
const productName = "有機蘋果";
const applePrice = 120;
let quantity = 2;
const inStock = true;
const subtotal = applePrice * quantity;
console.log(`${productName}小計 ${subtotal} 元`);
welcomebtn.addEventListener("click", function(){
    
    welcome.textContent = ("Welcome");
})

