// Question 1: Search Insert Position

// function searchInsert(arr, target) {
//     let st = 0;
//     let en = arr.length - 1;

//     while (st <= en) {
//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] === target) {
//             return mid;
//         } else if (arr[mid] < target) {
//             st = mid + 1;
//         } else {
//             en = mid - 1;
//         }
//     }

//     return st;
// }

// let arr = [10, 20, 30, 40, 50];

// console.log(searchInsert(arr, 30)); // 2
// console.log(searchInsert(arr, 25)); // 2
// console.log(searchInsert(arr, 5));  // 0
// console.log(searchInsert(arr, 60)); // 5

// Question 2: Floor and Ceil

// function findFloorCeil(arr, target) {
//     let st = 0;
//     let en = arr.length - 1;

//     let floor = -1;
//     let ceil = -1;

//     while (st <= en) {
//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] === target) {
//             return [arr[mid], arr[mid]];
//         } else if (arr[mid] < target) {
//             floor = arr[mid];
//             st = mid + 1;
//         } else {
//             ceil = arr[mid];
//             en = mid - 1;
//         }
//     }

//     return [floor, ceil];
// }

// let arr = [10, 20, 30, 40, 50];

// console.log(findFloorCeil(arr, 25)); // [20, 30]
// console.log(findFloorCeil(arr, 30)); // [30, 30]
// console.log(findFloorCeil(arr, 5));  // [-1, 10]
// console.log(findFloorCeil(arr, 60)); // [50, -1]


// Question 3 — Search in Rotated Sorted Array

// function searchRotated(arr, target) {
//     let st = 0;
//     let en = arr.length - 1;

//     while (st <= en) {
//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] === target) {
//             return mid;
//         }

//         if (arr[st] <= arr[mid]) {
//             if (arr[st] <= target && target < arr[mid]) {
//                 en = mid - 1;
//             } else {
//                 st = mid + 1;
//             }
//         } else {
//             if (arr[mid] < target && target <= arr[en]) {
//                 st = mid + 1;
//             } else {
//                 en = mid - 1;
//             }
//         }
//     }

//     return -1;
// }

// let arr = [50, 60, 70, 10, 20, 30, 40];

// console.log(searchRotated(arr, 20)); // 4
// console.log(searchRotated(arr, 70)); // 2
// console.log(searchRotated(arr, 50)); // 0
// console.log(searchRotated(arr, 40)); // 6
// console.log(searchRotated(arr, 90)); // -1


// Question 4 — Find Minimum in Rotated Sorted Array

// function findMin(arr) {
//     let st = 0;
//     let en = arr.length - 1;

//     while (st < en) {
//         let mid = Math.floor((st + en) / 2);

//         if (arr[mid] < arr[en]) {
//             en = mid;
//         } else {
//             st = mid + 1;
//         }
//     }

//     return arr[st];
// }

// let arr = [50, 60, 70, 10, 20, 30, 40];

// console.log(findMin(arr)); // 10


// Question 5 — Find Peak Element


// function findPeakElement(arr) {
//     let st = 0;
//     let en = arr.length - 1;
//   while (st < en) {
//     let mid = Math.floor((st + en) / 2);
//     if (arr[mid] > arr[mid + 1]) {
//       en = mid;
//     } else {
//       st = mid + 1;
//     }
//   }
//   return st;
// }

// let arr = [10, 20, 40, 30, 15];

// console.log(findPeakElement(arr));


// Question 6 — Square Root using Binary Search

// function squareRoot(n) {
//     let st = 0;
//     let en = n;
//     let ans = 0;

//     while (st <= en) {
//         let mid = Math.floor((st + en) / 2);
//         let midSquare = mid * mid;

//         if (midSquare === n) {
//             return mid;
//         } else if (midSquare < n) {
//             ans = mid;
//             st = mid + 1;
//         } else {
//             en = mid - 1;
//         }
//     }

//     return ans;
// }

// console.log(squareRoot(36)); // 6
// console.log(squareRoot(20)); // 4
// console.log(squareRoot(10)); // 3
// console.log(squareRoot(0));  // 0
// console.log(squareRoot(1));  // 1


// Question 7 — Binary Search on Answer

// function minEatingSpeed(piles, h) {
//     let st = 1;
//     let en = Math.max(...piles);
//     let ans = en;

//     while (st <= en) {
//         let mid = Math.floor((st + en) / 2);
//         let totalHours = 0;

//         for (let i = 0; i < piles.length; i++) {
//             totalHours += Math.ceil(piles[i] / mid);
//         }

//         if (totalHours <= h) {
//             ans = mid;
//             en = mid - 1;
//         } else {
//             st = mid + 1;
//         }
//     }

//     return ans;
// }

// let piles = [30, 11, 23, 4, 20]
// let h = 5;

// console.log(minEatingSpeed(piles, h));