//  1-الاطبع داخل window
 window.alert(" welcome to my frist stie")

// 2-تحويل العمله 
function exchangeEgyPound(amount) {
    let rate = 0.03235; 
    return amount * rate;
}
console.log(exchangeEgyPound(2000)); 

//  3-تكرار الطبع وتنفيذ الشرط 
function printNumbers() {
    for (let i = 1; i <= 20; i++) {
        if (i % 2 === 0) {
            console.log("Im even");
        } else {
            console.log(i);
        }
    }
}

// 4-بيانات المستخدام والتحق منها 
let firstName, birthYear, mobileNumber, userColor;

do {
    firstName = prompt("Enter your first name:");
} while (!isNaN(firstName) || firstName === null);

do {
    mobileNumber = prompt("Enter your mobile number (11 digits):");
} while (isNaN(mobileNumber) || mobileNumber.length !== 11);

do {
    birthYear = prompt("Enter your birth year (after 1900):");
} while (isNaN(birthYear) || parseInt(birthYear) <= 1900);

do {
    userColor = prompt("Choose a color (red, green, or blue):").toLowerCase();
} while (userColor !== "red" && userColor !== "green" && userColor !== "blue");

let currentYear = new Date().getFullYear();
let age = currentYear - parseInt(birthYear);

// 5-داله تاخد ارقم صحيحه 
function equalFunc(a, b, c) {
    if (a === b && b === c) return 3;
    if (a === b || a === c || b === c) return 2;
    return 0;
}

// 6-جمع الأرقام حتى 50 أو الصفر
let sum = 0;
while (true) {
    let input = prompt("Enter a number to sum (0 to stop):");
    let num = parseInt(input);
    
    if (isNaN(num)) continue; // تخطي القيم غير الرقمية
    if (num === 0) break; // توقف عند إدخال 0
    
    sum += num;
    if (sum > 50) {
        alert("Sum exceeded 50!");
        break;
    }
}
alert("Total Sum is: " + sum);

// 7-طباعة العناوين بالترتيب (H1 to H6) باستخدام Loop:
let msg = prompt("Enter a message to display in headers:");
for (let i = 1; i <= 6; i++) {
    document.write(`<h${i}> ${msg} </h${i}>`);
}