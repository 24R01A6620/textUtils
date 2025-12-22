import { useState } from 'react';
import './App.css';
import About from './components/About';
import Alert from './components/Alert';
import Navbar from './components/Navbar';
import TextForm from './components/TextForm';
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Link
} from "react-router-dom";


function App() {

  {/* =============  ALERT  ============= */}
  const [alert,setAlert] = useState(null);
  const showAlert=(message , type)=>{
    setAlert({
      msg: message,
      type :type
    })
    setTimeout(()=>{
      setAlert(null);
    },1500);
  }


   {/* =============  MODE  ============= */}
  const [mode,setMode]= useState('light');
  const [navHex, setNavHex] = useState("#737981ff");
  {/*  toggle for switch 
  const toggleMode=()=>{
    if (mode ==='light'){
      setMode('dark');
      document.body.style.backgroundColor='#042743'; 
      showAlert("dark mode has been enabled","success");
    }
    else{
      setMode('light');
      document.body.style.backgroundColor='white';
      showAlert("light mode has been enabled","success");
    }
  }   */}
  const toggleMode = (mode) => {
    if (mode === "Primary") {
      setMode("primary");
      setNavHex("#012B69");
      document.body.style.backgroundColor = "#A8BFE1";
      showAlert("Primary mode has been enabled", "primary");
    }
    else if (mode === "Secondary") {
      setMode("secondary");
      setNavHex("#3F474E");
      document.body.style.backgroundColor = "#BEC3C9";
      showAlert("Secondary mode has been enabled", "secondary");
    }
    else if (mode === "Success") {
      setMode("success");
      setNavHex("#03522D");
      document.body.style.backgroundColor = "#C2F4DC";
      showAlert("Success mode has been enabled", "success");
    }
    else if (mode === "Danger") {
      setMode("danger");
      setNavHex("#B90113");
      document.body.style.backgroundColor = "#F5C0C5";
      showAlert("Danger mode has been enabled", "danger");
    }
    else if (mode === "Warning") {
      setMode("warning");
      setNavHex("#E3AB01");
      document.body.style.backgroundColor = "#F5E4B3";
      showAlert("Warning mode has been enabled", "warning");
    }
    else if (mode === "Info") {
      setMode("info");
      setNavHex("#02A6C7");
      document.body.style.backgroundColor = "#D9F7FD";
      showAlert("Info mode has been enabled", "info");
    }
    else if (mode === "Light") {
      setMode("light");
      setNavHex("#f8f9fa");
      document.body.style.backgroundColor = "#E8E8E8";
      showAlert("Light mode has been enabled", "light");
    }
    else if (mode === "Dark") {
      setMode("dark");
      setNavHex("#212529");
      document.body.style.backgroundColor = "#33414E";
      showAlert("Dark mode has been enabled", "dark");
    }
  };
  
  
  
  
  return (
    <> 
    <BrowserRouter>
      <Navbar navHex={navHex}  mode={mode} toggleMode={toggleMode}/>
      <Alert alert={alert}/>
      <div className="container my-3">
        <Routes>
          <Route exact path="/" element={<TextForm heading="Enter the text to analysis" mode={mode} showAlert={showAlert} />} />
          <Route exact path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>   
    </>
  );
}

export default App;
