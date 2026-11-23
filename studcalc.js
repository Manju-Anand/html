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
for(let i=1;i<=50;i++){
    console.log ("Number is : " + i );
}