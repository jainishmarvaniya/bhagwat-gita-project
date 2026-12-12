import React from 'react'
  
function Donate() {
  return (
    <>
    
      <div className="position-relative mt-3">
        <h1 style={{position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "white", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", fontSize: "3rem", fontWeight: "bold", textAlign: "center"}}>
          DONATE
        </h1>
        <img src="/imagedonate.png" className="img-fluid shadow-lg rounded-3" style={{height: "250px", width: "90%", display: "block", marginLeft: "auto", marginRight: "auto", objectFit: "cover"}} alt="Bhagavad Gita" />
      </div>

      <div className="text">
        <h5>Support the Digital Revival of Ancient Wisdom</h5>
        <br /><br />
        <p>Your generous support enables the Ved Vyas Foundation to offer a suite of spiritual resources entirely
          free<br />
          of charge and devoid of distractions. By donating, you help us maintain and expand our offerings, such
          as<br />
          the ad-free Bhagavad Gita website, mobile apps and GitaGPT AI chatbot, ensuring that the essence of
          Sanatana<br />
          Dharma reaches the hands and hearts of seekers around the world without any barriers.
        </p>
        <br />
        <p>
          Our dedication is to the digitization and modern presentation of the Ramayan, Mahabharat, Vedas,
          Puranas,<br />
          and other precious Indian scriptures. With your contribution, we continue to create and
          innovate—providing<br />
          state-of-the-art applications for state-of-the-art spirituality, accessible to all, anytime and
          anywhere.<br />
        </p>
        <br /><br />
        <img src="/Screenshot 2025-08-18 201459.png" alt="" />
        <br /><br />
        <h5>Scan the QR code with any UPI app to make your donation.</h5>
        <br />
        <p>
          <span style={{color: "black"}}>UPI ID:</span>
          <span style={{color: "orange"}}>vedvyasfoundation@icici</span>
        </p>
      </div>
    </>
  )
}

export default Donate
