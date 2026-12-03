function calculator() {
    let studname = prompt("Enter Student Name");
    let mark1 = Number(prompt("Enter Mark1"));
    let mark2 = Number(prompt("Enter Mark2"));
    let mark3 = Number(prompt("Enter Mark3"));

    let total = mark1 + mark2 + mark3;
    let average = total / 3;

    console.log("Student Name : " + studname)
    console.log("Mark1 : " + mark1)
    console.log("Mark2 : " + mark2)
    console.log("Mark3 : " + mark3)

    console.log("Total Marks : " + total)
    console.log("Average : " + average)

}

function elec() {
    let units = 150;
    if (units <= 100) {
        console.log("Low Consumption");
        alert("Low Consumption");
    } else if (units <= 200) {
        console.log("Medium Consumption");
        alert("Medium Consumption");

    } else {
        console.log("High Consumption");
        alert("High Consumption");
    }
}
// let num1=20;
// let num2=30;
// let opertor = "+";
// switch (opertor){
//     case "+":
//         console.log(num1 + num2);
//         break;
//         case "-":
//         console.log(num1 - num2);
//         break;
//         case "*":
//         console.log(num1 * num2);
//         break;
//         case "/":
//         console.log(num1 / num2);
//         break;
//         default:
//             console.log("Invalid opertaor");
// }
// for(let i=1;i<=50;i++){
//     console.log ("Number is : " + i );
// }
// let i=1;
// while(i<=5){
//     console.log(i);
//     i++;
// }
// let i=10;
// do{
//     console.log("Hello JS");
// } while (i<5);
// let choice;
// do {

//     console.log("1. Pizza");
//     console.log("2. Burger");
//     console.log("3. Juice");
//     console.log("4. exit");


//     choice = Number(prompt("Select Your Choice"));
//     if(choice===1){
//         console.log("Pizza Selected");
//     } else if(choice===2){
//         console.log("Burger Selected");
//     } else if(choice===3){
//         console.log("Juice Selected");
//     } 


// } while(choice!==4);
// console.log("Thank You");
// let menu = ["Home", "About Us", "Services", "Contact Us"];
// let navbar = document.getElementById("navbar");
// for (let i of menu) {
//     let link = document.createElement("a");
//     link.textContent = i;
//     link.href = "#" + i.toLowerCase();
//     navbar.appendChild(link);
// }
// let images = [
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOJ4IZbkwwyJD4dq7MObC7x1gpYN0xVkTOV_X9T9ZCMQ&s=10",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4Y0gi55HZHJ_9Tqz9Za1lSjwwoYuNknsLv6snN2eO7w&s=10",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRQ0AV0nVoEDBQGeup06iM0kSKZCsnQ6YX8erVWuXIQsQ&s=10",
//     "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT058b8vbEPQ6d2EuII5fD3Wu75qvreciqzKJE2PWZ68g&s=10"
// ];

// let gallery = document.getElementById("gallery");

// for (let i of images) {

//     let img = document.createElement("img");

//     img.src = i;

//     gallery.appendChild(img);
// }

const products = [
    { id:1, name: "Laptop", price: 1000, stock: 5 },
    { id:2, name: "Phone", price: 500, stock: 10 },
    { id:3, name: "Tablet", price: 300, stock: 8 },
    { id:4, name: "Headphones", price: 100, stock: 15 },
    { id:5, name: "Smartwatch", price: 200, stock: 3 }
];

// const hasLowstock = products.some(product => product.stock < 5);
// console.log("Is there any product with low stock? " + hasLowstock);

// const haslowstock = products.every(product => product.stock > 0);
// console.log("Are all products in stock? " + haslowstock);

// const totalStock = products.reduce((accumulator, product) => accumulator + product.stock, 0);
// console.log("Total stock of all products: " + totalStock);


    console.log(products);


products.forEach(product => {
    console.log("Product Name: " + product.name);
});

const result = products.filter(function(product) {
    return product.price < 300;
});

console.log(result);
let result1 = products.find(function(product) {
    return product.id === 4;
});

console.log(result1);

let result2 = products.filter(function(product) {
    return product.stock < 10;
});

console.log(result2);





