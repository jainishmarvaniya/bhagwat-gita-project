import React from 'react';
import { Link } from "react-router-dom";
import '../gita.css';

function Navbar() {
  return (
    <>
      <nav className="navbar navbar-expand-lg shadow-sm">
       <div className="container-fluid">

     <div className="gitaa">
    <Link className="navbar-brand" to="/home" style={{color:'black'}}>Bhagavad Gita</Link>
    </div>
     
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
      <span className="navbar-toggler-icon"></span>
    </button>

    <div className="collapse navbar-collapse" id="navbarNav">
      <ul className="navbar-nav mx-auto mb-2 mb-lg-0">

  <li className="nav-item dropdown">
  <Link className="nav-link dropdown-toggle" to="#" data-bs-toggle="dropdown">
    Chapters
  </Link>

  <ul className="dropdown-menu p-3" style={{ minWidth: "290px" }}>
    <div className="row">
      <div className="col-6">
        {[...Array(9)].map((_, i) => (
          <li key={i}>
            <Link className="dropdown-item" to={`/chapter/${i + 1}`}>
              <i className="bi bi-file-earmark-text" style={{color:'orange'}}></i> Chapter {i + 1}
            </Link>
          </li>
        ))}
      </div>

      <div className="col-6">
        {[...Array(9)].map((_, i) => (
          <li key={i + 9}>
            <Link className="dropdown-item" to={`/chapter/${i + 10}`}>
              <i className="bi bi-file-earmark-text" style={{color:'orange'}}></i> Chapter {i + 10}
            </Link>
          </li>
        ))}
      </div>
    </div>
  </ul>
</li>

        <li className="nav-item"><Link className="nav-link" to="/Quotes">Quotes</Link></li>
        <li className="nav-item"><Link className="nav-link" to="/About">About Gita</Link></li>
        <li className="nav-item"><Link className="nav-link" to="https://bhagavadgita.io/gitagpt">Gita AI</Link></li>
        <li className="nav-item"><Link className="nav-link" to="/Donate">Donate</Link></li>
        <li className="nav-item"><Link className='nav-link' to="/chapters">Chapters</Link></li>
      </ul>

      <form className="d-flex align-items-center">  
        <input className="search-box me-2" type="search" placeholder="Search"/>
        <button type="button" className="icon-btn"><i className="bi bi-moon"></i></button>

        <div className="dropdown ms-2">
          <Link className="btn btn-link dropdown-toggle p-0" to="#card" data-bs-toggle="dropdown">
            <img src="https://flagcdn.com/w20/gb.png" className="lang-flag" alt="EN"/>
          </Link>
          <ul className="dropdown-menu dropdown-menu-end">
            <li><Link className="dropdown-item" to="#card"><img src="https://flagcdn.com/w20/gb.png" className="me-2"/> English</Link></li>
            <li><Link className="dropdown-item" to="#card"><img src="https://flagcdn.com/w20/in.png" className="me-2"/> Hindi</Link></li>
          </ul>
        </div>
      </form>
    </div>
  </div>
</nav>

    </>
  )
}

export default Navbar
