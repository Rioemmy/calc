const display = document.getElementById("display") ;
const allButtons = document.getElementsByTagName("button");
const backSpace = document.getElementById("backSpace") ;
const calc = document.getElementById("calc") ;
const clear = document.getElementById("clear") ;
const percent = document.getElementById("percent") ;



for (let i = 0; i < allButtons.length; i++) {
    allButtons[i].addEventListener('click', function() {
   display.value += allButtons[i].value
});
    
} 

backSpace.addEventListener('click', function() {
       display.value = display.value.slice(0, -1)
})

clear.addEventListener('click', function() {
     display.value =""

})
 
calc.addEventListener('click', cal)

 function cal() {
   display.value = eval(display.value) 
   // not ideal for a real project cause it makes it suspectible to injection
}

// percent.addEventListener('click', function() {
//   display.value += string(number((display.value)/100) ) 
// })
  





