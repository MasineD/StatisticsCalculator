// Function to calculate the variance
import { calculateMean } from "./Mean";

export function calculateVariance(array: number[]) {
    if (array.length === 1) {
        document.querySelector(".result")!.textContent = `The VARIANCE is 0`;
        return;
    }
    const mean = calculateMean(array);
    const vArray = array.map((el) => {
        const diff = el - mean;
        const squaredDiff = Math.pow(diff,2);
        return squaredDiff;
    });
    let vSum = 0;;
    for(let i = 0; i < vArray.length; i++) {
        vSum += vArray[i];
    }
    document.querySelector("#result")!.textContent = `The VARIANCE is ${vSum /array.length}`;
    return (vSum /array.length);
}