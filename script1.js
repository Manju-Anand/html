// const tt=document.getElementById("title");

// console.log(tt);
// tt.textContent="New Title";
// const p1=document.getElementById("para");
// console.log(p1);
// p1.textContent="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rerum sunt incidunt aperiam soluta ullam autem illo rem aliquid consequatur mollitia, dolor expedita! Inventore soluta, atque nobis pariatur molestiae voluptate explicabo?"


// const m1=document.getElementsByClassName("m1");
// console.log(m1);
// m1[0].textContent="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum!";

// const m2=document.getElementsByTagName("h3");
// console.log(m2);

// const title2=document.querySelector("#title");
// console.log(title2);

// const desp =document.querySelector(".para1");
// console.log(desp);

// const container=document.querySelector("#container");
// container.innerHTML="<h1>New Heading</h1>";

// const heading=document.querySelector("#title");
// heading.style.color="red";
// heading.style.backgroundColor="yellow";

// ==============================4-12-26

// const heading=document.querySelector("#heading");
// heading.classList.add("success");
// heading.classList.remove("success");

// heading.classList.add("error");
// heading.classList.toggle("error");

// const container = document.querySelector(".student-container");

// const card=document.createElement("div");
// card.textContent="Hello Student";
// card.classList.add("student-card");
// container.appendChild(card);

const students=[
    {id:1,name:"John",age:20},
    {id:2,name:"Jane",age:22},
    {id:3,name:"Bob",age:19},   
]
const container=document.querySelector("#student-container");
students.forEach((student)=>{
    const card=document.createElement("div");
    card.classList.add("student-card");
    card.innerHTML=`
    <h3>${student.name}</h3>
    <p>Age: ${student.age}</p>
    `;
    container.appendChild(card);
});   
