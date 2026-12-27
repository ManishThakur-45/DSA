// Sum of Absolute Differences

/*
Question: Sum of Absolute Differences

Given an array of integers, find the sum of absolute
differences between every possible pair.

Condition: Each pair must be counted only once.

Input:  [1, 3, 5, 7]
Output: 20

Approach: Nested Loop / Pair Traversal
Time Complexity: O(n²)
Auxiliary Space: O(1) for fixed-size numbers
*/

// let arr = [1, 3, 5, 7];
// let sum = 0;

// for (let i = 0; i < arr.length; i++) {

//     for (let j = i + 1; j < arr.length; j++) {

//         let diff = Math.abs(arr[i] - arr[j]);

//         sum += diff;
//     }
// }

// console.log("Sum of Absolute Differences:", sum);


//Multiplication of Previous and Next

/*
Question: Multiplication of Previous and Next

Replace every array element with the multiplication
of its previous and next elements.

Conditions:
1. First element = First * Second
2. Middle element = Previous * Next
3. Last element = Second Last * Last

Input:  [2, 3, 4, 5, 6]
Output: [6, 8, 15, 24, 30]

Approach: Neighbour Traversal
Time Complexity: O(n)
Space Complexity: O(n)
*/

// let arr = [2, 3, 4, 5, 6];
// let n = arr.length;
// let result = [];

// if (n <= 1) {
//     result = [...arr];
// } else {

//     for (let i = 0; i < n; i++) {

//         if (i === 0) {
//             result.push(arr[i] * arr[i + 1]);
//         }

//         else if (i === n - 1) {
//             result.push(arr[i - 1] * arr[i]);
//         }

//         else {
//             result.push(arr[i - 1] * arr[i + 1]);
//         }
//     }
// }

// console.log("Original Array:", arr);
// console.log("Updated Array:", result);


// 3. Minimum Value to Add for Balanced Array

/*
Question: Minimum Value to Add for Balanced Array

Given an array of even size, find the minimum
non-negative value that must be added to one element
to make the sum of both halves equal.

Input:  [1, 2, 3, 4, 5, 6]
Output: 9

Left Sum  = 6
Right Sum = 15
Difference = 9

Approach: Array Partitioning / Sum Accumulation
Time Complexity: O(n)
Auxiliary Space Complexity: O(1)
*/

// let arr = [1, 2, 3, 4, 5, 6];

// let n = arr.length;
// let mid = Math.floor(n / 2);

// let leftSum = 0;
// let rightSum = 0;

// // Calculate left half sum
// for (let i = 0; i < mid; i++) {
//     leftSum += arr[i];
// }

// // Calculate right half sum
// for (let i = mid; i < n; i++) {
//     rightSum += arr[i];
// }

// let result = Math.abs(leftSum - rightSum);

// console.log("Left Sum:", leftSum);
// console.log("Right Sum:", rightSum);
// console.log("Minimum Value:", result);


//4. Sort First Half Ascending and Second Half Descending

/*
Question: Sort First Half Ascending
          and Second Half Descending

Given an array of integers:

1. Sort the first half in ascending order.
2. Sort the second half in descending order.
3. If the array size is odd, the middle element
   belongs to the second half.

Input:  [5, 2, 8, 1, 4, 3]
Output: [2, 5, 8, 4, 3, 1]

Approach: Divide, Sort and Combine
Time Complexity: O(n log n) in Node.js (V8)
Space Complexity: O(n)
*/

// let arr = [5, 2, 8, 1, 4, 3];

// let mid = Math.floor(arr.length / 2);

// // Divide array
// let firstHalf = arr.slice(0, mid);
// let secondHalf = arr.slice(mid);

// // Ascending order
// firstHalf.sort((a, b) => a - b);

// // Descending order
// secondHalf.sort((a, b) => b - a);

// // Combine both halves
// let result = firstHalf.concat(secondHalf);

// console.log("Original Array:", arr);
// console.log("First Half:", firstHalf);
// console.log("Second Half:", secondHalf);
// console.log("Sorted Array:", result);