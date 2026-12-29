// Question 1 —  Find Target Index

// let prompt = require('prompt-sync')()
// let arr = [ 2, 5, 8, 19, 45, 67, 78, 88, 94];
// let t = Number(prompt('Enter a number '))
// let st = 0, en = arr.length-1, index = -1;

// while(st <= en){
//     let mid = Math.floor((st+en)/2);
//     if(arr[mid] == t){
//         index = mid;
//         break;
//     }
//     else if(arr[mid]<t){
//         st = mid +1;
//     }
//     else{
//         en = mid - 1;
//     }
// }

// if (index == -1) {
//     console.log('not found');
// }else{
//     console.log('element found at '+ index + ' index')
// }


// Question 2 — Target Not Found

// let arr = [10, 20, 30, 40, 50, 60, 70];
// let t = 90;
// let st = 0, en = arr.length-1, index = -1;
// while (st<= en) {
//     let mid = Math.floor((st + en)/2);
//     if(arr[mid]==t){
//         index=mid;
//         break;
//     }
//     else if(arr[mid]<t){
//         st = mid +1
//     }else{
//         en = mid -1
//     }
// }
// if (index == -1) {
//     console.log("Element Not Found ")
// }else{
//     console.log("Element Fount At "+ index + " Index")
// }


// Question 3 — Descending Order Binary Search

// let arr = [90, 80, 70, 60, 50, 40, 30];
// let t = 80;
// let st = 0, en = arr.length-1, index = -1;

// while (st<= en) {

//     let mid = Math.floor((st + en)/2)
//     if(arr[mid]== t){
//         index = mid;
//         break;
//     }
//     else if (arr[mid]< t) {
//         en = mid - 1;
//     } else {
//         st = mid + 1;
//     }
// }

// if(index == -1){
//     console.log("Element Not Found")
// }else{
//     console.log("Element Found At "+ index + " Index")
// }


// Question 4 — Binary Search using Function


// function binarySearch(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;

//     while (st <= en) {

//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] === t) {
//             return mid;
//         }
//         else if (arr[mid] < t) {
//             st = mid + 1;
//         }
//         else {
//             en = mid - 1;
//         }
//     }

//     return -1;
// }

// let arr = [10, 20, 30, 40, 50, 60, 70];


// let result = binarySearch(arr, 10);

// console.log("Index Is "+ result);


// Question 5 — Binary Search using Recursion

function binarySearch(arr, t, st, en) {

    if (st > en) {
        return -1;
    }

    let mid = Math.floor((st + en) / 2);

    if (arr[mid] === t) {
        return mid;
    }else if (arr[mid] < t) {
        return binarySearch(arr, t, mid + 1, en);
    } else {
        return binarySearch(arr, t, st, mid - 1);
    }
}

let arr = [5, 10, 15, 20, 25, 30, 35];


let result = binarySearch(arr, 100, 0, arr.length - 1);

console.log("Index Is " + result);