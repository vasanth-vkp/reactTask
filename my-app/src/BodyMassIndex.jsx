import React from 'react'
import { useState } from 'react'
import { useEffect } from 'react';
import uwImg from "./assets/underwe.jpg";
import hiImg from "./assets/obes.png";
import goodImg from "./assets/goodbody.jpg";

export default function BodyMassIndex() {
    const [height,setHeight]=useState("");
    const [weight,setWeight]=useState("");
    const [image, setImage] = useState(null);
    const [msg, setMsg] = useState("");
    const bmi =Number(weight) /((Number(height) / 100) * (Number(height) / 100));
    useEffect(()=>{
      if(bmi<=18.5){
        setImage(uwImg);
        setMsg("ur weight is low");
      }
      else if(bmi>=30.0){
        setImage(hiImg);
        setMsg("ur weight is high");
      }
        else{
        setImage(goodImg);
        setMsg("ur in crt weight");
      }
    },[bmi])

  return (
    <div>
        <>

        <input type="number"placeholder='enter your weight'onChange={(e)=>setWeight(e.target.value)}/>
        <br></br>
        <br></br>
        <p>Enter Your Height</p>
        <input type='number'placeholder='Enter Your Weight'onChange={(e)=>setHeight(e.target.value)}/>
        </>
        <img src={image}alt='BMI result'  width="200px"heigth="300px"></img>
        <h3>BMI Result:{msg}</h3>
    </div>
  )
}

