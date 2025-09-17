// The calculator component for the application
 import { bubbleSort } from "./BubbleSort";

 export function calculateMedian(array: number[]) {
        if (array.length === 1) {
            document.querySelector(".result")!.textContent = `The MEDIAN is ${array[0]}`;
            return;
        }
        // Calculating for even length arrays
        let median;
        const newArray = bubbleSort(array);
        if(array.length %2=== 0) {
            median = (newArray[newArray.length / 2 - 1] + newArray[newArray.length / 2]) / 2;
            document.querySelector(".result")!.textContent = `The MEDIAN is ${median}`;
            return;
        } 
        else if(array.length % 2 === 1) {
            median = (newArray[Math.floor(newArray.length / 2)]);
            document.querySelector("#result")!.textContent = `The MEDIAN is ${median}`;
            return;
        }
    }