//Bubble sort is a simple comparison-based sorting algorithm that repeatedly steps through a list,
//  compares adjacent elements, and swaps them if they are in the wrong order.

//it can have 2 version normal bubble sort which have time complexity O(n2)& the optimized version O(n).

// in normal form the code runs through the entire loop even if the array is already sorted.
// while in optimized form the loop breaks after one pass with zero swaps.

//normal BubbleSort ----------------

function BubbleSort(arr) {
    let n = arr.length;
    for (i = 0; i < n - 1; i++) {
        for (j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
    return arr;
}
let arr = [5, 4, 16, 9, 15, 7, 1, 0];
let res = BubbleSort(arr);
console.log(res);

//optimized form-----------


function BubbleSort(arr) {
    let n = arr.length;
    for (i = 0; i < n - 1; i++) {
        let isswapped = false;        // tracking swapping is happening or not
        for (j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                let temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
                isswapped = true;
            }
        }
        if (!isswapped) break;
    }
    return arr;
}