/*Given an integer array arr[] and k. Find the k'th smallest element in the given array.
Note: k is always smaller than the size of the array.

Examples:

Input: arr[] = [10, 5, 4, 3, 48, 6, 2, 33, 53, 10], k = 4
Output: 5
Explanation: 4th smallest element in the given array is 5.

Input: arr[] = [7, 10, 4, 3, 20, 15], k = 3
Output: 7
Explanation: 3rd smallest element in the given array is 7.*/
//Using Max-Heap - O(n * log(k)) Time and O(k) Space
class MaxHeap {
    constructor() {
        this.heap = [];
    }

    get count() {
        return this.heap.length;
    }

    push(val) {
        this.heap.push(val);
        let i = this.heap.length - 1;

        while (i > 0) {
            let parent = Math.floor((i - 1) / 2);
            if (this.heap[parent] >= this.heap[i]) break;

            // Swap
            [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
            i = parent;
        }
    }

    pop() {
        if (this.heap.length === 0) {
            console.log("Heap is empty");
            return -1;
        }

        let top = this.heap[0];
        this.heap[0] = this.heap[this.heap.length - 1];
        this.heap.pop();

        let i = 0;
        while (true) {
            let left = 2 * i + 1;
            let right = 2 * i + 2;
            let largest = i;

            if (left < this.heap.length && this.heap[left] > this.heap[largest])
                largest = left;
            if (right < this.heap.length && this.heap[right] > this.heap[largest])
                largest = right;
            if (largest === i) break;

            [this.heap[i], this.heap[largest]] = [this.heap[largest], this.heap[i]];
            i = largest;
        }

        return top;
    }

    top() {
        if (this.heap.length === 0) {
            console.log("Heap is empty");
            return -1;
        }
        return this.heap[0];
    }
}

function kthSmallest(arr, k) {
    
    // Create a max heap 
    let pq = new MaxHeap();

    // Iterate through the array elements
    for (let i = 0; i < arr.length; i++) {
        
        // Push the current element onto the max heap
        pq.push(arr[i]);

        // If the size of the max heap exceeds k,
        //remove the largest element
        if (pq.count > k)
            pq.pop();
    }

    return pq.top();
}

// Driver code
let arr = [10, 5, 4, 3, 48, 6, 2, 33, 53, 10];
let K = 4;

console.log(kthSmallest(arr, K));
//Using QuickSelect
function partition(arr, left, right) {

    // Choose the last element as pivot
    let pivot = arr[right];
    let i = left;

    // Traverse the array and move elements <= pivot to the left
    for (let j = left; j < right; j++) {
        if (arr[j] <= pivot) {

            // Swap current element with element at i
            [arr[i], arr[j]] = [arr[j], arr[i]];
            i++;
        }
    }

    // Place the pivot in its correct position
    [arr[i], arr[right]] = [arr[right], arr[i]];
    return i;
}

function quickSelect(arr, left, right, k) {

    if (left <= right) {

        // Partition around pivot
        let pivotIndex = partition(arr, left, right);

        // Found k-th smallest
        if (pivotIndex === k)
            return arr[pivotIndex];

        else if (pivotIndex > k)
            return quickSelect(arr, left, pivotIndex - 1, k);

        else
            return quickSelect(arr, pivotIndex + 1, right, k);
    }
    return -1;
}

function kthSmallest(arr, k) {
    return quickSelect(arr, 0, arr.length - 1, k - 1);
}

// Driver code
// let arr = [10, 5, 4, 3, 48, 6, 2, 33, 53, 10];
// let k = 4;
// console.log(kthSmallest(arr, k));
//Using Counting Sort
function kthSmallest(arr, k) {
    
    // First, find the maximum element in the array
    let maxElement = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maxElement) maxElement = arr[i];
    }

    // Create a frequency array
    let freq = new Array(maxElement + 1).fill(0);
    for (let i = 0; i < arr.length; i++) {
        freq[arr[i]]++;
    }

    // Track cumulative frequency to find k-th smallest
    let count = 0;
    for (let i = 0; i <= maxElement; i++) {
        if (freq[i] !== 0) {
            count += freq[i];
            if (count >= k) {
           
                // If we have seen k or more elements,
                // return the current element
                return i;
            }
        }
    }
    return -1;
}

// Driver Code
