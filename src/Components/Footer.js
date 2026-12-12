import React from 'react'
import { Link } from "react-router-dom";
import '../gita.css';

function Footer() {
  return (
    <>
      <footer className="foo mb-4">
        <Link to="About.html">About Us</Link>
        <Link to="Home.html">App</Link>
        <Link to="Home.html">Bhagavad Gita AI</Link>
        <Link to="Acknowledgements.html">Acknowledgements</Link>
        <Link to="Privacy">Privacy</Link>
        <Link to="Terms">Terms</Link>
        <Link to="Blog">Blog</Link>
        <Link to="Donate.html">Donate</Link>
        <Link to="Api">Api</Link>
        <Link to="Contact Us">Contact Us</Link>

            <div style={{marginTop:"20px"}}>
                <Link to="https://facebook.com" target="_blank" style={{margin:"0 10px"}}>
                    <img src="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/icons/facebook.svg" alt="Facebook" width="28" height="28" />
                </Link>
                <Link to="https://github.com/gita" target="_blank" style={{margin:"0 10px"}}>
                    <img src="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.10.5/icons/github.svg" alt="GitHub" width="28" height="28" />
                </Link>
                <Link to="https://x.com" target="_blank" style={{margin:"0 10px"}}/>
                     <i className="bi bi-twitter-x"></i>            
            </div>

            <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",flexWrap:"wrap", marginTop:"10px", fontSize:"13px"}}>
        
                <p style={{margin:"0",marginLeft:"400px"}}>&copy; 2025 Copyright: <Link to='https://vedvyas.org/' style={{color:" orange"}}>Ved Vyas Foundation.</Link> All rights reserved.</p>
         
                    <span style={{marginLeft:"auto", display:"flex", alignItems:"center"}}>
                        <Link to="#"><img src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg" height="28" alt="Get it on Google Play" style={{marginRight:"8px"}}/></Link>
                        <Link to="#"><img src="https://developer.apple.com/assets/elements/badges/download-on-the-app-store.svg" height="28" alt="Download on the App Store"/></Link>
                    </span>
            </div>
    </footer>
  
    </>
  )
}

export default Footer
