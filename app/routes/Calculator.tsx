// The calculator component for the application
import { useState } from "react";
import { calculateMean } from "./Mean";
import { calculateMedian } from "./Median";
import { calculateMode } from "./Mode";
import { getLowest } from "./Lowest";
import { getHighest } from "./Highest";
import { calculateRange } from "./Range";
import { calculateVariance } from "./Variance";
import { calculateStandardDeviation } from "./sDeviation";
import { useNavigate } from "react-router";

function Calculator() {
    // Function to get input from the user
    const [userInput, setUserInput] = useState("");
    const [probability, setProbability] = useState(0);
    const navigate = useNavigate();

    function handleInputChange(event: React.ChangeEvent<HTMLInputElement>) {
        setUserInput(event.target.value);
    }

    let inputArray: number[] = [];
    function getInput() {
        if (userInput.trim() === "") {
            alert("Please enter some numbers.");
            return [0];
        }
        inputArray = userInput.split(",").map(el => Number(el));
        return inputArray;
    }
    // Bonus function to determine the probability of a number
    function probabilityFeature(array: number[]) {
       const num = prompt("Enter a number to find its probability:");
       let total = 0;
        for(let i = 0; i < array.length; i++) {
            if(array[i] === Number(num)) {
                total++;
            }
        }
        // check if the number exists in the array
        if (total === 0) {
            document.querySelector(".result")!.textContent = `The number ${num} does not exist in the input array.`;
            return;
        }
        const prob = total / inputArray.length;
        setProbability(prob);
        document.querySelector(".result")!.textContent = `The PROBABILITY of ${num} is ${prob}`;
        return;
    }
    // Function to clear the input and result
    function clearInput() {
        setUserInput("");
        document.querySelector(".result")!.textContent = "Result";
    }
    // function to turn off the calculator
    function turnOffCalculator() {
        const power = confirm("Are you sure you want to turn off the calculator?");
        if (power) {
            navigate('/');;
        }
        setUserInput("");
        inputArray = [];
    }

  return (
    <div className="calculator">
      <input value={userInput} 
      onChange={handleInputChange} type="text" placeholder="Enter NUMBERS separated by commas" className="userInput"/>
        <div className="Btns">
            <div className="controlBtns">
                <button id="powerBtn" onClick={turnOffCalculator}>OFF</button>
                <p id="result" aria-placeholder="Result">Result</p>
                <button id="ClearBtn" onClick={clearInput}>Clear</button>
            </div>
            <div className="extraBtns">
                <button id='exponentBtn'>Exponent</button>
                <button id='rootBtn'>Root</button>
                <button id='factorialBtn'>n!</button>
                <button id='percentBtn'>%</button>
            </div>
            <div className="mathBtns">
            <button className="LowestBtn" onClick={() => getLowest(getInput())}>Lowest</button>
            <button className="RangeBtn" onClick={() => calculateRange(getInput())}>Range</button>
            <button className="HighestBtn" onClick={() => getHighest(getInput())}>Highest</button>
            <button className="MeanBtn" onClick={() => calculateMean(getInput())}>Mean</button>
            <button className="ModeBtn" onClick={() => calculateMode(getInput())}>Mode</button>
            <button className="MedianBtn" onClick={() => calculateMedian(getInput())}>Median</button>
            <button className="sDeviationBtn" onClick={() => calculateStandardDeviation(getInput())}>stndDeviation</button>
            <button className="VarianceBtn" onClick={() => calculateVariance(getInput())}>Variance</button>
            <button className="probabilityBtn" onClick={() => probabilityFeature(getInput())}>Probability</button>
            <button className="q1Btn" onClick={() => calculateStandardDeviation(getInput())}>Quartile 1</button>
            <button className="IQRBtn" onClick={() => calculateVariance(getInput())}>IQR</button>
            <button className="q3Btn" onClick={() => probabilityFeature(getInput())}>Quartile 3</button>
            </div>
            <div className="otherBtns">
               <div className="numbers">
                <button className="numBtn">7</button>
                <button className="numBtn">8</button>
                <button className="numBtn">9</button>
                <button className="numBtn">4</button>
                <button className="numBtn">5</button>
                <button className="numBtn">6</button>
                <button className="numBtn">1</button>
                <button className="numBtn">2</button>
                <button className="numBtn">3</button>
                <button className="numBtn">0</button>
                <button className="numBtn">.</button>
                <button className="numBtn">,</button>
               </div>
               <div className="arithmeticBtns">
                <button className="arithBtn">+</button>
                <button className="arithBtn">-</button>
                <button className="arithBtn">x</button>
                <button className="arithBtn">/</button>
                <button className="">(-)</button>
                <button id="equalsBtn">=</button>
               </div>
            </div>
        </div>
    </div>
  );
}

export default Calculator;