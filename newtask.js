const students = [
    { id: 1, name: "John", course: "python", marks: 90 },
    { id: 2, name: "Jane", course: "java", marks: 80 },
    { id: 3, name: "Bob", course: "javascript", marks: 85 },
    { id: 4, name: "Alice", course: "c++", marks: 45 },
    { id: 5, name: "Tom", course: "html", marks: 75 }
]
const container = document.querySelector(".stud-dashboard");
// students.forEach((student) => {
//     if (student.marks >= 50) {
//         const card = document.createElement("div");
//         card.classList.add("stud-card");

//         card.innerHTML = `
//     <h3>${student.name}</h3>
//     <p>Course: ${student.course}</p>
//     <p>Marks: ${student.marks}</p>

//    <h2 class="success">status:Passed </h2>

//    `;

//         container.appendChild(card);
//     } else {
//         const card = document.createElement("div");
//         card.classList.add("stud-card");

//         card.innerHTML = `
//     <h3>${student.name}</h3>
//     <p>Course: ${student.course}</p>
//     <p>Marks: ${student.marks}</p>

//    <h2 class="error">status:Passed </h2>

//    `;

//         container.appendChild(card);
//     }
// });


function displayStudents() {
    container.innerHTML = "";
    students.forEach((student) => {
        let status;
        let statcolor;
        let statclass;
        if (student.marks >= 50) {
            status = "Passed";
            statcolor = "green";
            statclass = "success";
        } else {
            status = "Failed";
            statcolor = "red";
            statclass = "error";
        }
        const card = document.createElement("div");
        card.classList.add("stud-card");

        card.innerHTML = `
    <h3>${student.name}</h3>
    <p>Course: ${student.course}</p>
    <p>Marks: ${student.marks}</p>
    <h2 class=${statclass} style="color: ${statcolor};">status: ${status}</h2>
    `;
        container.appendChild(card);
    });
}
// displayStudents();
function greet() {
    console.log("Hello");
}

const button = document.querySelector('#clickbtn');
button.addEventListener("click", function() {
    console.log("Button clicked");
    greet();

});
let likes=0;
const button1 = document.querySelector('#clickbtn');
const counter = document.querySelector('#count');
button1.addEventListener("click", function() {
    likes++;
    counter.textContent = `Likes: ${likes}`;
});
const plusButton = document.querySelector('#plusbtn');
const minusButton = document.querySelector('#minusbtn');
plusButton.addEventListener("click", function() {
    likes++;
    counter.textContent = `Likes: ${likes}`;
});
minusButton.addEventListener("click", function() {
    likes--;
    counter.textContent = `Likes: ${likes}`;
});

const box = document.querySelector('#box');
box.addEventListener("dblclick", function() {
    box.style.backgroundColor = "blue";
});

const card = document.querySelector('.card');
card.addEventListener("mouseover", function() {
    card.style.backgroundColor = "yellow";
});
card.addEventListener("mouseout", function() {
    card.style.backgroundColor = "white";
});
card.addEventListener("mouseenter", function() {
    card.style.backgroundColor = "red";
});
card.addEventListener("mouseleave", function() {
    card.style.backgroundColor = "white";
});

const input = document.querySelector('#username');
input.addEventListener("keydown", function() {
    console.log("Key down");
});
input.addEventListener("keyup", function() {
    console.log("Key up");
});

const searchInput = document.querySelector('#search');
const searchResults = document.querySelector('#searchresult');
searchInput.addEventListener("input", function() {
    searchResults.textContent= searchInput.value;  
});




