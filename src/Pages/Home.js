import React from 'react'
import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
function Home() {
    const apiKey = process.env.REACT_APP_GITAKEY;
    const apiUrl = "https://bhagavad-gita3.p.rapidapi.com/v2/chapters/?skip=0&limit=18";
    const [chapters, setChapters] = useState([]);
    useEffect(() => {
        fetch(apiUrl, {
            headers: {
                "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
                "x-rapidapi-key": apiKey
            }
        })
            .then(res => res.json())
            .then(res => setChapters(res));
    }, []);

    return (
        <>
      <div className="position-relative mt-3">
        <h1 style={{position:"absolute",top:"38%",left:"50%",transform:"translate(-50%, -50%)",color:"white",textShadow:"2px 2px 4px rgba(0, 0, 0, 0.7)",fontSize:"3rem",fontWeight:"bold",textAlign:"center"}}>
          Experience the Gita <span className="or">Anywhere, Anytime</span>
        </h1>

        <button class="read-now-btn" style={{position:"absolute",top:"64%",left:"45%"}}>Read now</button>

        <img src="/image1.png" className="im" height="300px" width="100%" style={{position:"absolute",top:"50%"}} />
        <img src="/imagehome.png" alt="Bhagavad Gita" className="img-fluid shadow-lg rounded-3" style={{height:"360px",width:"90%",marginBottom:"30px",display:"block",marginLeft:"auto",marginRight:"auto",objectFit:"cover"}} />
      </div>

      <br />

      <div className="row mt-2 bootomofimage" style={{width:'90%'}}>
        <div className="col text-center">
          <h5 style={{fontSize:'15px'}}>Verse of the day - BG 6.12  -----------------------------------------------------------------------------------</h5>
          <p>
            There, having made the mind one-pointed, with the actions of the mind and senses controlled, let him, seated on the seat, practice Yoga for<br /> the purification of the self.
          </p>
          <a href="https://bhagavadgita.io/verse-of-the-day" className="see" style={{marginLeft:"163px"}}>SEE MORE</a>
        </div>
      </div>

      <br />

      
<section class="subscribe-section">
    <div class="container">
      <h2>Have the Shloka of the Day delivered to your <br/> inbox each morning</h2>
      <form class="row justify-content-center subscribe-form">
        <div class="col-md-3 col-sm-6 mb-2">
          <input type="text" class="form-control" placeholder="Enter Your Name" />
        </div>
        <div class="col-md-4 col-sm-6 mb-2">
          <input type="email" class="form-control" placeholder="Enter Your Email" />
        </div>
        <div class="col-md-2 col-sm-6 mb-2">
          <button type="submit" class="btn btn-subscribe w-100">Subscribe</button>
        </div>
      </form>
    </div>

    <img src="image.png" style={{width:"100vw",height:"300px",position:"absolute",left:"0",top:"0",marginTop:"0",objectFit:"cover",zIndex:"0"}}/>
  </section>
    
       <div class="text12" style={{fontStyle:"italic"}}>
        <h1>Chapters</h1>
    </div>
    
    <div class="container my-4" id="card">
        <div className="row row-cols-1 row-cols-md-2 g-4">
          {chapters?.map((d) => (
            <div className="col-md-6" key={d.id}>
              <div className="card h-100">
                <div className="card-body">
                  <h5 className="card-title" style={{color:'orange'}}>Chapters {d.id}</h5>
                  <h5 className="card-title">Chapters Name: {d.name}</h5>
                  <h5 className="card-title">Translate Into English: {d.name_transliterated}</h5>
                  <p className="card-text">Summary: {d.chapter_summary}</p>
                  <p><h4><i class="bi bi-list-ul"></i> {d.verses_count} Verses</h4></p>
                  <Link to={`/chapter/${d.id}`} className="btn btn-success">Explore Chapter</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        </div>
    
      
    </>
  );
}

export default Home