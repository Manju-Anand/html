const tt=document.getElementById("title");
console.log(tt);
tt.textContent="New Title";
const p1=document.getElementById("para");
console.log(p1);
p1.textContent="Lorem ipsum, dolor sit amet consectetur adipisicing elit. Rerum sunt incidunt aperiam soluta ullam autem illo rem aliquid consequatur mollitia, dolor expedita! Inventore soluta, atque nobis pariatur molestiae voluptate explicabo?"


const m1=document.getElementsByClassName("m1");
console.log(m1);
m1[0].textContent="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum!";

const m2=document.getElementsByTagName("h3");
console.log(m2);

const title2=document.querySelector("#title");
console.log(title2);
// title2.textContent="New Title 2";
const desp =document.querySelector(".para1");
console.log(desp);
// desp.textContent="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quisquam, voluptatum!";