const btn=document.querySelector("#clickbtn");
const displaymsg=document.querySelector("#displaymsg");
btn.addEventListener("click",function(){
    displaymsg.textContent="Button clicked";
});

const mainh1=document.querySelector("#mainhead");
mainh1.addEventListener("dblclick",function(){
    mainh1.textContent="Javascript Events";
});

const box=document.querySelector(".box");
box.addEventListener("mouseenter",function(){
    box.style.backgroundColor="green";
});

box.addEventListener("mouseleave",function(){
    box.style.backgroundColor="red";
});

const input=document.querySelector("#studname");
// input.addEventListener("input",function(){
//     displaymsg.textContent=input.value;
// });
input.addEventListener("focus",function(){
    input.style.backgroundColor="yellow";
});
input.addEventListener("blur",function(){

    input.style.backgroundColor="white";
});
input.addEventListener("keydown",function(event){
    displaymsg.textContent="Last Key down :"+ event.key;
    if(event.key==="Escape"){
        displaymsg.textContent="You pressed Escape key";
    }
});

const usernameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const submitButton = document.querySelector("#submitbtn");
const registerForm = document.querySelector("#registerform");
registerForm.addEventListener("submit", function(event) {
    event.preventDefault();
    console.log("Form submitted");

});

// submitButton.addEventListener("click", function() {
//     const name = usernameInput.value;
//     const email = emailInput.value;
//     const password = passwordInput.value;
//     console.log("Name:", name);
//     console.log("Email:", email);
//     console.log("Password:", password);
//     // You can perform further actions here, such as sending the data to a server or validating the inputs.
// });

// if (usernameInput.value === "" ) {
//    console.log("Please enter your name");
//   } else { console.log("Valid name"); 

//   }
  registerForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = usernameInput.value.trim();
    if (name === "") {
      console.log("Please enter your name");
    } else {
        console.log("Valid name");
    }
    const email = emailInput.value.trim();
    if (!email.includes("@")) {
        console.log("Please enter a valid email address");
    } else {
        console.log("Valid email");
    }
    const password = passwordInput.value.trim();
    if (passwordInput.length < 8) {
        console.log("Password must be at least 8 characters long");
    } else {
        console.log("Valid password");
    }

  });


