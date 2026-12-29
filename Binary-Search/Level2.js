// Question 1 — First Occurrence

// function firstOccurrence(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;
//     let index = -1;

//     while (st <= en) {

//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] === t) {
//             index = mid;
//             en = mid - 1;
//         }
//         else if (arr[mid] < t) {
//             st = mid + 1;
//         }
//         else {
//             en = mid - 1;
//         }
//     }

//     return index;
// }

// let arr = [10, 20, 20, 20, 30, 40, 50];

// console.log(firstOccurrence(arr, 20));
// console.log(firstOccurrence(arr, 50));
// console.log(firstOccurrence(arr, 100));



// Question 2 — Last Occurrence

// function lastOccurrence(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;
//     let index = -1;

//     while (st <= en) {

//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] === t) {
//             index = mid;
//             st = mid + 1;
//         }
//         else if (arr[mid] < t) {
//             st = mid + 1;
//         }
//         else {
//             en = mid - 1;
//         }
//     }

//     return index;
// }

// let arr = [10, 20, 20, 20, 20, 20, 30];

// console.log(lastOccurrence(arr, 20));
// console.log(lastOccurrence(arr, 30));
// console.log(lastOccurrence(arr, 100));


// Question 3 — Count Occurrences

// function firstOccurrence(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;
//     let index = -1;

//     while (st <= en) {

//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] === t) {
//             index = mid;
//             en = mid - 1;
//         }
//         else if (arr[mid] < t) {
//             st = mid + 1;
//         }
//         else {
//             en = mid - 1;
//         }
//     }

//     return index;
// }
// function lastOccurrence(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;
//     let index = -1;

//     while (st <= en) {

//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] === t) {
//             index = mid;
//             st = mid + 1;
//         }
//         else if (arr[mid] < t) {
//             st = mid + 1;
//         }
//         else {
//             en = mid - 1;
//         }
//     }

//     return index;
// }
// function countOccurrences(arr, t) {

//     let first = firstOccurrence(arr, t);

//     if (first === -1) {
//         return 0;
//     }

//     let last = lastOccurrence(arr, t);

//     let count = last - first + 1;

//     return count;
// }
// let arr = [2, 4, 4, 4, 4, 6, 8];
// console.log(countOccurrences(arr, 4));
// console.log(countOccurrences(arr, 6));
// console.log(countOccurrences(arr, 100));


//  Question 4 — Search Insert Position


// function searchInsert(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;

//     while (st<= en) {
//         let mid = Math.floor((st+en)/2)

//         if (arr[mid]== t) {
//             return mid;
//         } else if (arr[mid]< t) {
//              st = mid + 1;
//         } else {
//              en = mid -1;
//         }
//         }

//     return st;
// }

// let arr = [10, 20, 30, 40, 50];

// console.log(searchInsert(arr, 30));
// console.log(searchInsert(arr, 25));
// console.log(searchInsert(arr, 5));
// console.log(searchInsert(arr, 60));


// Question 5 — Floor of an Element

// function findFloor(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;
//     let ans = -1;

//     while (st<= en) {
//         let mid = Math.floor((st+en)/2)
//         if(arr[mid]==t){
//             return arr[mid];
//         }
//         else if (arr[mid]<t) {
//             ans = arr[mid];
//             st = mid +1;
//         }
//         else{
           
//             en = mid -1;
//         }
//     }

//     return ans;
// }

// let arr = [10, 20, 30, 40, 50, 60, 70];

// console.log(findFloor(arr, 65));
// console.log(findFloor(arr, 35));
// console.log(findFloor(arr, 40));
// console.log(findFloor(arr, 100));
// console.log(findFloor(arr, 5));


// Question 6 — Ceil of an Element

// function findCeil(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;
//     let ans = -1;

//     while (st <= en) {
//         let mid = Math.floor((st+en)/2)


//         if(arr[mid]===t){
//             return arr[mid];
//         }
        
//         else if(arr[mid] < t){
//               st = mid + 1;      
//         }
        
//         else{
//              ans =  arr[mid];
//              en = mid - 1;  
//         }
//     }

//     return ans;
// }

// let arr = [10, 20, 30, 40, 50, 60, 70];

// console.log(findCeil(arr, 25));
// console.log(findCeil(arr, 65));
// console.log(findCeil(arr, 40));
// console.log(findCeil(arr, 100));
// console.log(findCeil(arr, 5));


// Question 7 — Lower Bound

// function lowerBound(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;
//     let ans = arr.length;

//     while (st <= en) {
//         let mid = Math.floor((st+en)/2)

//         if(arr[mid] >= t){
//          ans = mid;
//         en = mid - 1;
//     } else{
//         st = mid +1
//     }

//     }
//     return ans;
// }

// let arr = [10, 20, 20, 20, 30, 40, 50];

// console.log(lowerBound(arr, 20));
// console.log(lowerBound(arr, 25));
// console.log(lowerBound(arr, 35));
// console.log(lowerBound(arr, 5));
// console.log(lowerBound(arr, 60));

// Question 8 — Upper Bound

// function upperBound(arr, t) {

//     let st = 0;
//     let en = arr.length - 1;
//     let ans = arr.length;

//     while (st <= en) {
//         let mid = Math.floor((st + en) / 2) 

//         if (arr[mid] > t) {
//             ans = mid;
//             en = mid - 1;
//         }
//         else {
//             st = mid + 1;
//         }
//     }

//     return ans;
// }

// let arr = [10, 20, 20, 20, 30, 40, 50];

// console.log(upperBound(arr, 20));
// console.log(upperBound(arr, 25));
// console.log(upperBound(arr, 50));
// console.log(upperBound(arr, 5));
// console.log(upperBound(arr, 60));

