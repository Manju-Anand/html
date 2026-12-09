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


