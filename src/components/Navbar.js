import React from 'react'
import PropTypes from 'prop-types'
import { Link } from "react-router-dom";

export default function Navbar(props) {

  const handleMood = (event) => {
  let selected = event.target.innerText;  
  console.log("Selected mood:", selected);
  props.toggleMode(selected);
};


  return (
    <>
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`} style={{ backgroundColor: props.navHex }}>
    <div className="container-fluid">
    <Link className="navbar-brand" to="/">TEXTUtils</Link>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
        <li className="nav-item">
          <Link className="nav-link active" aria-current="page" to="/">Home</Link>
        </li>
        <li className="nav-item">
          <Link className="nav-link" to="/about">About</Link>
        </li>
      </ul>

      {/*
      <div className={`form-check form-switch text-${props.mode==='light'?'dark':'light'}`}>
        <input className="form-check-input" onClick={props.toggleMode} type="checkbox" role="switch" id="switchCheckDefault"/>
        <label className="form-check-label" htmlFor="switchCheckDefault">Enable dark mode</label>
      </div>
      */}

      {/* ================== DROPDOWN =====================*/}
      <div className="dropdown">
        <button className="btn btn-secondary dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false">Dropdown button</button>
        <ul className="dropdown-menu">
          <li><Link className="dropdown-item" to="#" onClick={handleMood}>Primary</Link></li>
          <li><Link className="dropdown-item" to="#" onClick={handleMood}>Secondary</Link></li>
          <li><Link className="dropdown-item" to="#" onClick={handleMood}>Success</Link></li>
          <li><Link className="dropdown-item" to="#" onClick={handleMood}>Danger</Link></li>
          <li><Link className="dropdown-item" to="#" onClick={handleMood}>Warning</Link></li>
          <li><Link className="dropdown-item" to="#" onClick={handleMood}>Info</Link></li>
          <li><Link className="dropdown-item" to="#" onClick={handleMood}>Light</Link></li>
          <li><Link className="dropdown-item" to="#" onClick={handleMood}>Dark</Link></li>
        </ul>
      </div>
 
      {/* ================== SEARCH =====================*/}
      <form className="d-flex" role="search">
        <input className="form-control me-2"  type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-primary" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>
</>
  )
}
