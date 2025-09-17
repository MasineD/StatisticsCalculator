 // Function to calculate the highest number
export function getHighest(array: number[]) {
    if (array.length === 1) {
    document.querySelector(".result")!.textContent = `The HIGHEST is ${array}`;
        return;
    }
    const highest = Math.max(...array);
    document.querySelector("#result")!.textContent = `The HIGHEST is ${highest}`;
    return highest;
}