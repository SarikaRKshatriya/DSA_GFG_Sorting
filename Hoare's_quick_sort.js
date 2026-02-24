/* This function takes the first element as pivot, and places
   all the elements smaller than the pivot on the left side
   and all the elements greater than the pivot on
   the right side. It returns the index of the last element
   on the smaller side */
function partition(arr, low, high) {
    let pivot = arr[low];
    let i = low - 1, j = high + 1;

    while (true) {
    
        // Find leftmost element greater 
        // than or equal to pivot
        do {
            i++;
        } while (arr[i] < pivot);

        // Find rightmost element smaller
        // than or equal to pivot
        do {
            j--;
        } while (arr[j] > pivot);

        // If two pointers met
        if (i >= j) return j;

        // Swap arr[i] and arr[j]
        [arr[i], arr[j]] = [arr[j], arr[i]];
    }
}

/* The main function that implements QuickSort
 arr[] --> Array to be sorted,
 low  --> Starting index,
 high  --> Ending index */
function quickSort(arr, low, high) {
    if (low < high) {
    
        /* pi is partitioning index, arr[pi] is now
           at right place */
        let pi = partition(arr, low, high);

        // Separately sort elements before 
        // partition and after partition
        quickSort(arr, low, pi);
        quickSort(arr, pi + 1, high);
    }
}

// Driver code to test above functions
let arr = [10, 7, 8, 9, 1, 5];
let n = arr.length;
quickSort(arr, 0, n - 1);
console.log("Sorted array:");
console.log(arr.join(' '));