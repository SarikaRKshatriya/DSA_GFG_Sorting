/*Given an array arr[], the task is to partition the array by assuming last element as pivot element.

The partition of an array must satisfy the following two conditions:

Elements smaller than or equal to the pivot element appear before pivot in the array.
Elements larger than the pivot element appear after pivot in the array.
Note: There might be more than one possible partition arrays.

Examples:

Input: arr[] = [5, 13, 6, 9, 12, 11, 8]
Output: [5, 6, 8, 13, 9, 12, 11] 
Explanation: All elements smaller than pivot element [5, 6] were arranged before it and elements larger than pivot [13, 9, 12, 11] were arranged after it.

Input: arr[] = [4, 10, 9, 8, 16, 19, 9]
Output: [4, 9, 8, 9, 10, 16, 19] 
Explanation: All elements smaller than or equal to pivot element [4, 9, 8] were arranged before it and elements larger than pivot [10, 16, 19] were arranged after it.*/
// JavaScript program to partition the array
// using naive partition approach

// Function to partition the array according 
// to pivot index element
function partition(arr) {
    let n = arr.length;
    
    // Last element will be the pivot value
    let pivot = arr[n - 1];
    
    // create a temp array to store the 
    // elements in order
    let temp = new Array(n);
    let idx = 0;
    
    // First fill element smaller than or equal to
    // pivot, into the temp array
    for (let i = 0; i < n; i++) {
        if (arr[i] <= pivot) 
            temp[idx++] = arr[i];
    }
    
    // Now fill the elements greater than pivot
    for (let i = 0; i < n; i++) {
        if (arr[i] > pivot) 
            temp[idx++] = arr[i];
    }
    
    // copy the elements from temp to arr
    for (let i = 0; i < n; i++) {
        arr[i] = temp[i];
    }
}

// Driver Code
let arr = [5, 13, 6, 9, 12, 11, 8];
partition(arr);
console.log(arr.join(' '));