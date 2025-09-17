// The landing page component for the application
import { useNavigate } from "react-router";
import 'app/app.css';

function LandingPage() {
    const navigate = useNavigate();

    function handleStart() {
        // Logic to handle the start button click
        navigate("/calculator");
    }

  return (
    <div className="landing-page">
      <div className="contentContainer">
        <div className="textContent">
            <h1>Statistics Calculator</h1>
            <p>This is a statistics calculator website. It allows for basic statistics<br /> calculations
                ,with an ADDITIONAL feature to calculate the probability of a <br />number in an array.
            </p>
        </div>
        <button id="startBtn" onClick={handleStart}>Get Started</button>
      </div>
    </div>
  );
}

export default LandingPage;