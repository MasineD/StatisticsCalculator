// Function to calculate the mean
 export function calculateMean(array: number[]) {
    let sum = array.reduce((acc, val) => acc + val, 0);
        // for(let i = 0; i < array.length; i++) {
        //     sum += array[i];
        // }
        document.querySelector("#result")!.textContent = `The MEAN is ${sum / array.length}`;
        return (sum / array.length);
    }