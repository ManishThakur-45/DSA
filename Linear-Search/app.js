
// Question 1: Find First Occurrence of Target

// let prompt = require('prompt-sync')();
// let arr = [ 12, 56, 32, 89, 15, 98, 34];
// let t = Number(prompt("Enter a number to search: "));
// let index = -1;
// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === t) {
//         index = i;
//         break;
//     }
// }
// if (index !== -1) {
//     console.log(`Number found at index: ${index}`);
// } else {
//     console.log("Number not found");
// }

// Question 2: Count Occurrences of Target

// let arr = [10, 20, 30, 20, 50, 20];
// let target = 20;
// let count = 0;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === target) {
//         count++;
//     }
// }

// if (count > 0) {
//     console.log(`Number found ${count} times`);
// } else {
//     console.log("Number Not Found");
// }


// Question 3: Find Last Occurrence

// let arr = [10, 20, 30, 20, 50, 20];
// let target = 20;
// let index = -1;

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i] === target) {
//         index = i;
//     }
// }

// if (index !== -1) {
//     console.log(`Number found at index: ${index}`);
// } else {
//     console.log("Number not found");
// }


//Question 4: Find All Occurrences

// let arr = [10, 20, 30, 20, 50, 20];
// let target = 20;
// let result = [];
// for(let i = 0; i < arr.length; i++){
//     if(arr[i]=== target){
//         result.push(i);
//     }
// }
// console.log(result)


// Question 5: Check Element Existence

// let arr = [10, 20, 30, 40, 50];
// let target = 90;
// let found = false;
// for(let i = 0; i < arr.length; i++){
//     if(arr[i] === target){
//         found = true;
//         break;
//     }
// }
// console.log(found)


// Question 6: Find Second Occurrence

// let arr = [10, 20, 30, 20, 50, 20];
// let target = 20;
// let count = 0;
// let index = -1;
// for(let i = 0; i < arr.length; i++){
//     if(arr[i]===target){
//         count++;
    
//     if(count === 2){
//         index = i
//         break
//     }
//     }}
// console.log(index)


//  Question 7: Search in String Array

// let arr = ["Rahul", "Amit", "Manish", "Rohit", "Vikas"];
// let target = "MANISH";
// let index = -1;

// target = target.toLowerCase();

// for (let i = 0; i < arr.length; i++) {
//     if (arr[i].toLowerCase() === target) {
//         index = i;
//         break;
//     }
// }

// console.log(index);


// Question 8: Find Kth Occurrence

// let arr = [10, 20, 30, 20, 50, 20, 60, 20];
// let target = 20;
// let k = 3;
// let count = 0, index = -1;
// for(let i = 0; i < arr.length; i++){
//     if(arr[i]===  target){
//         count++;
//         if(count == k){
//             index = i;
//             break;
//         }
//     }
// }
// console.log(index)


// Question 9: Find Closest Element to Target

// let arr = [10, 22, 28, 40, 50];
// let target = 30;
// let closest = arr[0];
// let minDiff = Math.abs(arr[0] - target);
// for(let i = 1; i < arr.length; i++){
//     let diff = Math.abs(arr[i]- target);
//     if(diff < minDiff){
//         minDiff = diff;
//         closest = arr[i];
//     }
// }
// console.log(closest)


// Question 10: Search in 2D Array


// let arr = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// let target = 60;
// let result = [-1, -1];

// for (let i = 0; i < arr.length; i++) {

//     for (let j = 0; j < arr[i].length; j++) {

//         if (arr[i][j] === target) {
//             result = [i, j];
//             break;
//         }
//     }

//     if (result[0] !== -1) {
//         break;
//     }
// }

// console.log(result);


function search2DArray(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < arr[i].length; j++) {
            if (arr[i][j] === target) {
                return [i, j];
            }
        }
    }

    return [-1, -1];
}

let arr = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

console.log(search2DArray(arr, 80));