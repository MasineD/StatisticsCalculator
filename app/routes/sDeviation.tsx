// Function to calculate the standard deviation
import { calculateVariance } from "./Variance";

export function calculateStandardDeviation(array: number[]) {
    const variance = calculateVariance(array);
    if (variance === undefined) {
        document.querySelector(".result")!.textContent = "Cannot calculate standard deviation";
        return;
    }
    const standardDeviation = Math.sqrt(variance);
    document.querySelector("#result")!.textContent = `The STANDARD DEVIATION is ${standardDeviation}`;
    return standardDeviation;
}