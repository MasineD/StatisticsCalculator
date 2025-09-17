// Function to calculate the lowest number
export function getLowest(array: number[]) {
    if (array.length === 1) {
        document.querySelector(".result")!.textContent = `The LOWEST is ${array[0]}`;
        return;
    }
    const lowest = Math.min(...array);
    document.querySelector("#result")!.textContent = `The LOWEST is ${lowest}`;
    return lowest;
}