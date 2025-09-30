// ===1===
// var n = Number(window.prompt("Enter a number"));
// console.log(n);

// ===2===
// var n = Number(window.prompt("Enter a number"));
// if (n % 4 == 0) {
//     console.log("yes");
// }
// else {
//     console.log("no");
// }

// ===3===
// var n1 = Number(window.prompt("Enter a number1"));
// var n2 = Number(window.prompt("Enter a number2"));
// if (n1 >= n2) console.log(n1);
// else console.log(n2);

// ===4===
// var n = Number(window.prompt("Enter a number"));
// if (n > 0) {
//     console.log("positive");
// }
// else {
//     console.log("negative");
// }

// ===5===
// var n1 = Number(window.prompt("Enter a number1"));
// var n2 = Number(window.prompt("Enter a number2"));
// var n3 = Number(window.prompt("Enter a number3"));
// var maxx, minn;
// if (n1 > n2) {
//     if (n1 > n3) {
//         maxx = n1;
//         if (n2 > n3) {
//             minn = n3;
//         }
//         else {
//             minn = n2;
//         }
//     }
// }
// else if (n2 > n3) {
//     maxx = n2;
//     if (n1 > n3) {
//         minn = n3;
//     }
//     else {
//         minn = n1;
//     }
// }
// else {
//     maxx = n3;
//     minn = n1;
// }
// console.log("Max number:", maxx);
// console.log("Min number:", minn);

// ===6===
// var n = Number(window.prompt("Enter a number"));
// if (n % 2 == 0) {
//     console.log("even");
// }
// else {
//     console.log("odd");
// }

// ===8===
// var ch = prompt("Enter a character: ");
// if (
//   ch === 'a' || ch === 'A' ||
//   ch === 'e' || ch === 'E' ||
//   ch === 'i' || ch === 'I' ||
//   ch === 'o' || ch === 'O' ||
//   ch === 'u' || ch === 'U'
// ) {
//   console.log("Vowel");
// } else {
//   console.log("Consonant");
// }

// ===9===
// var n = Number(prompt("Enter a number: "));
// var output = "";
// for (var i = 1; i <= n; i++) {
//   output += i;
//   if (i < n) output += ", ";
// }
// console.log(output);

// ===10===
// var num = Number(prompt("Enter a number: "));
// var result = "";
// for (var i = 1; i <= 12; i++) {
//   result += (num * i) + " ";
// }
// console.log(result);

// ===11===
// var number = Number(prompt("Enter a number: "));
// var evens = "";
// for (var i = 2; i <= number; i += 2) {
//   evens += i + " ";
// }
// console.log(evens);

// ===12===
// var base = Number(prompt("Enter base: "));
// var exp = Number(prompt("Enter exponent: "));
// var pow = 1;
// for (var i = 1; i <= exp; i++) {
//   pow = pow * base;
// }
// console.log(pow);

// ===12===
// var m1 = Number(prompt("Enter mark 1: "));
// var m2 = Number(prompt("Enter mark 2: "));
// var m3 = Number(prompt("Enter mark 3: "));
// var m4 = Number(prompt("Enter mark 4: "));
// var m5 = Number(prompt("Enter mark 5: "));
// var total = m1 + m2 + m3 + m4 + m5;
// var average = total / 5;
// var percentage = (total / 500) * 100;
// console.log("Total Marks = " + total);
// console.log("Average Marks = " + average);
// console.log("Percentage = " + percentage);

// ===13===
// var month = Number(prompt("Enter month number: "));
// if (month === 1 || month === 3 || month === 5 || month === 7 ||
//     month === 8 || month === 10 || month === 12) {
//   console.log("Days in Month: 31");
// } else if (month === 4 || month === 6 || month === 9 || month === 11) {
//   console.log("Days in Month: 30");
// } else if (month === 2) {
//   console.log("Days in Month: 28 or 29");
// } else {
//   console.log("Invalid month");
// }

// ===14===
// var phy = Number(prompt("Enter Physics: "));
// var chem = Number(prompt("Enter Chemistry: "));
// var bio = Number(prompt("Enter Biology: "));
// var math = Number(prompt("Enter Mathematics: "));
// var comp = Number(prompt("Enter Computer: "));
// var totalMarks = phy + chem + bio + math + comp;
// var percentage2 = (totalMarks / 500) * 100;
// console.log("Percentage = " + percentage2);
// if (percentage2 >= 90) console.log("Grade A");
// else if (percentage2 >= 80) console.log("Grade B");
// else if (percentage2 >= 70) console.log("Grade C");
// else if (percentage2 >= 60) console.log("Grade D");
// else if (percentage2 >= 40) console.log("Grade E");
// else console.log("Grade F");

// ===15===
// var m = Number(prompt("Enter month number: "));
// switch (m) {
//   case 1: case 3: case 5: case 7: case 8: case 10: case 12:
//     console.log("31 days");
//     break;
//   case 4: case 6: case 9: case 11:
//     console.log("30 days");
//     break;
//   case 2:
//     console.log("28 or 29 days");
//     break;
//   default:
//     console.log("Invalid month");
// }

// ===16===
// var c = prompt("Enter a character: ");
// switch (c.toLowerCase()) {
//   case 'a':
//   case 'e':
//   case 'i':
//   case 'o':
//   case 'u':
//     console.log("Vowel");
//     break;
//   default:
//     console.log("Consonant");
// }

// ===17===
// var a = Number(prompt("Enter first number: "));
// var b = Number(prompt("Enter second number: "));
// switch (true) {
//   case (a > b):
//     console.log(a + " is maximum");
//     break;
//   case (b > a):
//     console.log(b + " is maximum");
//     break;
//   default:
//     console.log("Both are equal");
// }

// ===18===
// var x = Number(prompt("Enter a number: "));
// switch (x % 2) {
//   case 0:
//     console.log("Even");
//     break;
//   default:
//     console.log("Odd");
// }

// ===19===
// var y = Number(prompt("Enter a number: "));
// switch (true) {
//   case (y > 0):
//     console.log("Positive");
//     break;
//   case (y < 0):
//     console.log("Negative");
//     break;
//   default:
//     console.log("Zero");
// }

// ===20===
// var n1 = Number(prompt("Enter first number: "));
// var n2 = Number(prompt("Enter second number: "));
// var op = prompt("Enter operator (+, -, *, /): ");
// switch (op) {
//   case '+':
//     console.log(n1 + n2);
//     break;
//   case '-':
//     console.log(n1 - n2);
//     break;
//   case '*':
//     console.log(n1 * n2);
//     break;
//   case '/':
//     if (n2 !== 0) console.log(n1 / n2);
//     else console.log("Cannot divide by zero");
//     break;
//   default:
//     console.log("Invalid operator");
// }
