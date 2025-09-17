 // Function to calculate the range
 import { bubbleSort } from "./BubbleSort";

export function calculateRange(array: number[]) {
    const newArray = bubbleSort(array);
    if (newArray.length === 1) {
        document.querySelector(".result")!.textContent = `The RANGE is ${newArray[0]}`;
        return;
    }
    else{
        document.querySelector("#result")!.textContent = `The RANGE is ${newArray[newArray.length - 1] - newArray[0]}`;
        return;
    }
}