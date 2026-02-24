// JavaScript program to partition the array
// using Hoare's Partition Algorithm
function partition(arr) {
    let n = arr.length;
    let pivot = arr[0];
    let i = -1, j = n;
    while (true) {
    
        // find next element larger than pivot 
        // from the left
        do {
            i++;
        } while (arr[i] < pivot);
        
        // find next element smaller than pivot 
        // from the right
        do {
            j--;
        } while (arr[j] > pivot);
        
        // if left and right crosses each other
        // no swapping required
        if (i > j) break;
        
        // swap larger and smaller elements
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

// Driver Code
let arr = [5, 3, 8, 4, 2, 7, 1, 10];
partition(arr);
console.log(arr.join(' '));
/*Some Interesting Facts
Hoare's Partition Algorithm is generally faster than Lomuto's because it performs fewer swaps and makes only one traversal of the array, leading to better time complexity in practice.
It works in-place and does not require extra space, unlike the naive partitioning method which uses a temporary array.
It can be used to implement a stable version of Quick Sort with the right adjustments, though it is not inherently stable.
We can easily modify the algorithm to consider the first element (or any other element) as pivot by swapping first and last elements and then using the same code.*/