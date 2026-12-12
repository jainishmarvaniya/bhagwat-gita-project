function Quotes() {
  return (
    <>
      <div className="position-relative mt-4">
        <h1 style={{position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "white", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", fontSize: "2.5rem", fontWeight: "bold", textAlign: "center"}}>
          Bhagavad Gita Quotes By<br /> Lord Krishna
        </h1>
        <img src="/imagequotes.png" alt="Bhagavad Gita"
          className="img-fluid shadow-lg rounded-3" style={{height: "300px", width: "90%", display: "block", marginLeft: "auto", marginRight: "auto", objectFit: "cover"}} />
      </div>

      <div id="gitaCarousel" className="carousel slide" data-bs-ride="carousel">
        <div className="carousel-indicators">
          <button type="button" data-bs-target="#gitaCarousel" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
          <button type="button" data-bs-target="#gitaCarousel" data-bs-slide-to="1" aria-label="Slide 2"></button>
          <button type="button" data-bs-target="#gitaCarousel" data-bs-slide-to="2" aria-label="Slide 3"></button>
        </div>

        <div className="carousel-inner">

          <div className="carousel-item active text-center p-5">
            <p className="quote-number">QUOTE 1</p>
            <p className="quote-text">"Whenever dharma declines and the purpose of life is forgotten, <br />
              I manifest myself on earth. I am born in every age to protect the good, to destroy evil,<br />
              and to reestablish dharma."</p>
          </div>

          <div className="carousel-item text-center p-5">
            <p className="quote-number">QUOTE 2</p>
            <p className="quote-text">"As they approach me, so I receive them. All paths, Arjuna, lead to me."</p>
          </div>


          <div className="carousel-item text-center p-5">
            <p className="quote-number">QUOTE 101</p>
            <p className="quote-text">"Insert Bhagavad Gita Quote 101 here..."</p>
          </div>
        </div>

        <button className="carousel-control-prev" type="button" data-bs-target="#gitaCarousel" data-bs-slide="prev" aria-label="Previous">
          <span className="carousel-control-prev-icon bg-dark rounded-circle p-3" aria-hidden="true"></span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#gitaCarousel" data-bs-slide="next" aria-label="Next">
          <span className="carousel-control-next-icon bg-dark rounded-circle p-3" aria-hidden="true"></span>
        </button>
      </div>
     
    </>
  )
}

export default Quotes
