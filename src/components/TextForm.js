import React, {useState} from 'react'

export default function TextForm(props) {
  const myStyle1={
    border: '1px solid black'
  }

  const handleUpClick = ()=>{
     let newText= text.toUpperCase();
     setText(newText);
     props.showAlert("converted to uppercase","success");
  }

  const handleLowClick = ()=>{
     let newText= text.toLocaleLowerCase();
     setText(newText);
     props.showAlert("converted to lowercase","primary");
  }

  const speak = () => {
  let msg = new SpeechSynthesisUtterance();
  msg.text = text;
  window.speechSynthesis.speak(msg);
}

const handleinverseclick = () => {
    let newtext = "";
    for (let i = text.length - 1; i >= 0; i--) {
      newtext += text[i];
    }
    setText(newtext);
    props.showAlert("inverted ","success");
  };

  const handleClearclick = ()=>{
     let newText= "";
     setText(newText);
     props.showAlert("text cleared","success");
  }
  
  const handleOnChange = (event)=>{
     console.log("change");
     setText(event.target.value);
  }

  const [text,setText]=useState("");

  return (
    <div style={myStyle1}>
    <div className='container my-2 mx-2' style={{color: props.mode==='dark'?'white':'#042743'}} >
        <h2>{props.heading} </h2>
        <div className="mb-3">
            <textarea className="form-control" value={text} onChange={handleOnChange} style={{backgroundColor: props.mode==='dark'?'grey':'white' , color: props.mode==='dark'?'white':'#042743'}} id="myBox" rows="8"></textarea>
        </div>
        <button className={`btn btn-${props.mode} mx-2 my-2`} onClick={handleUpClick}>Convert to uppercase</button>
        <button className={`btn btn-${props.mode} mx-2 my-2`} onClick={handleLowClick}>Convert to lowercase</button>
        <button className={`btn btn-${props.mode} mx-2 my-2`} onClick={speak}>Speak</button>
        <button className={`btn btn-${props.mode} mx-2 my-2`} onClick={handleinverseclick}>Inverse</button>
        <button className={`btn btn-${props.mode} mx-2 my-2`} onClick={handleClearclick}>Clear</button>
    </div>

    <div className="container my-2 mx-2" style={{color: props.mode==='dark'?'white':'#042743'}} >
        <h1>YOUR TEXT SUMMARY</h1>
        <p>{text.length===0 ? 0 : text.split(" ").length} words and {text.length} characters</p>

        <p>{0.008 * text.split(" ").length} Min to read </p>

        <h2>Preview</h2>
        <p>{text}</p>
    </div>
    </div>
  )
}
