// Function to calculate the mode
 import { bubbleSort } from "./BubbleSort";

export function calculateMode(array: number[]) {
    if (array.length === 1) {
        document.querySelector(".result")!.textContent = `The MODE is ${array[0]}`;
        return;
    }
    const newArray = bubbleSort(array);
    let Counts : { [key: number]: number } = {};
    newArray.forEach((el) => {
      if(Counts[el]) {
        Counts[el] +=1;
      }
      else {
        Counts[el] = 1;
      }
    })
    // Finding the modes
    const modes = Object.keys(Counts).map(Number).filter(key => Counts[key] === Math.max(...Object.values(Counts)));  // convert keys to numbers
    
    document.querySelector("#result")!.textContent = `The MODE is ${modes.join(", ")}`;
    return modes;
}