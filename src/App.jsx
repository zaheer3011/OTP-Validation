import React, { useEffect, useRef, useState } from 'react'
import "./App.css";

const App = () => {

  const COUNT_DIGITS = 5;

  const [inputArr, setInputArr] = useState(new Array(COUNT_DIGITS).fill(""));

  const refArr = useRef([]);

  useEffect(() => {
    refArr.current[0]?.focus();
  }, [])

  const onHandleClicked = (value, index) => {
    console.log(value);

    if(isNaN(value)) return;

    const newArr = [...inputArr];
    const newValue = value;
    newArr[index] = value.slice(-1);
    setInputArr(newArr);  
    
    newValue && refArr.current[index + 1]?.focus();

  }

  const onhandleKey = (e, index) => {

    if(!e.target.value && e.key === 'Backspace') {
      refArr.current[index-1]?.focus();
    }

    if(e.target.value && e.key === "ArrowLeft") {
      refArr.current[index-1]?.focus();
    }
    
    if(e.target.value && e.key === "ArrowRight") {
      refArr.current[index+1]?.focus();
    }
  }

  return (
    <div className='App'>
      <h1>OTP Validation</h1>

      {inputArr.map((value, index, array) => {
        return <input type="text"  key={index} className='input-box' onChange={(e) => onHandleClicked(e.target.value, index)} value={inputArr[index]} onKeyDown={(e) => onhandleKey(e, index)} ref={(value) => (refArr.current[index] = value)}/>
      })}
      
    </div>
  ) 
}

export default App
