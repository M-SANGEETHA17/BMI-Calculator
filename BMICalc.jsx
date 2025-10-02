import { useState } from "react";
import "./BMICalc.css"

const BMICalc = () =>{
  const [height, setHeight] = useState(""); 
  const [weight, setWeight] = useState(""); 
  const [bmi, setBmi] = useState(""); 
  const [bmistatus, setBmistatus] = useState("");       
  const [error,setError] = useState("")

  const Calculate = () =>{
    const isValidHeight =  /^\d+$/.test(height);
    const isValidWeight =  /^\d+$/.test(weight);
    if(isValidHeight && isValidWeight){
        const heightMeter = height/100;
        const bmiValue = weight/(heightMeter*heightMeter)
        setBmi(bmiValue.toFixed(2))

        if(bmiValue<18.5){
            setBmistatus("UnderWeight")
          }
        else if(bmiValue >= 18.5 && bmiValue< 24.9)
        {
            setBmistatus("Normal")
        }
         else if(bmiValue >= 25 && bmiValue< 29.9)
        {
            setBmistatus("Overweight")
        }
        else{
            setBmistatus("Obesity")
        }
    }else{
        setError("Enter a valid numeric value for the height and weight")
    }
}

const ClearAll = () =>{
    setHeight("");
    setWeight("");
    setBmi("")
    setBmistatus("")
    setError("")

}

    return(
        <div id="title">
        <h2>BMI Calculator</h2>
        {error && <p style={{color:"red"}}>{error}</p>}
        
        <div id="input-box">
            <img src="bmiimg.jpg"></img><br></br>
            <label> Enter Your Height(cm) :</label>
            <input 
            type="number"
            value={height}
            placeholder="Enter Your Height"
            onChange={(e) => setHeight(e.target.value)}
            ></input><br></br>

            <label>Enter Your Weight(kg): </label>
            <input
            type="number"
            value={weight}
            placeholder="Enter your Weight"
            onChange={(e)=>setWeight(e.target.value)}
            ></input>
        </div>

        <div id="buttons">
            <button id="calculate" onClick={Calculate}>Calculate BMI</button>
            <button id="clear" onClick={ClearAll}>Clear All</button>
        </div>

        <div id="result">
            <h4>Value of BMI:  {bmi}  </h4>
            <h4>Your BMI Status:  {bmistatus}</h4>
            

        </div>
        </div>
     
    );
}
export default BMICalc
