
// Task 1 – Select by ID
let student = document.getElementById("studentName");

student.textContent = "Manju Anand";


// Task 2 – Select by Class Name
let course = document.getElementsByClassName("course");

course[0].textContent = "AI Integrated Python Full Stack Development";


// Task 3 – Select by Tag Name
let paragraphs = document.getElementsByTagName("p");

for (let i = 0; i < paragraphs.length; i++) {
    paragraphs[i].style.color = "blue";
}


// Task 4 – Select using querySelector()
let heading = document.querySelector("h1");

heading.textContent = "Welcome to My Student Dashboard";
