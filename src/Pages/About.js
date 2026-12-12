import React from 'react'

function About() {
  return (
    <>
        <div className="position-relative mt-4">
        <h1 style={{position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "white", textShadow: "2px 2px 4px rgba(0, 0, 0, 0.7)", fontSize: "2.5rem", fontWeight: "bold", textAlign: "center"}}>
           ABOUT BHAGWAT GITA</h1>
        <img src="/imageabout.png" alt="Bhagavad Gita" className="img-fluid shadow-lg rounded-3" style={{height: "300px", width: "90%", display: "block", marginLeft: "auto", marginRight: "auto", objectFit: "cover"}} />
      </div>

      <div className="text">
        <br />
        <p>Bhagavad Gita, also known as the Gita - "The Song of The Lord" is a practical guide to one's life that
            guides<br />
            one to re-organise their life, achieve inner peace and approach the Supreme Lord (the Ultimate Reality).
            It<br />
            is a 700-verse text in Sanskrit which comprises chapters 23 through 40 in the Bhishma-Parva section of
            the<br />
            Mahabharata.
        </p><br /><br />
        <p>
            The Bhagavad Gita is a dialogue between Arjuna, a supernaturally gifted warrior and his guide and charioteer<br />
            Lord Krishna on the battlefield of Kurukshetra. As both armies stand ready for the battle, the mighty<br />
            warrior Arjuna, on observing the warriors on both sides becomes overwhelmed with grief and compassion due to<br />
            the fear of losing his relatives and friends and the consequent sins attributed to killing his own<br />
            relatives. So, he surrenders to Lord Krishna, seeking a solution. Thus, follows the wisdom of the Bhagavad<br />
            Gita. Over 18 chapters, Gita packs an intense analysis of life, emotions and ambitions, discussion of<br />
            various types of yoga, including Jnana, Bhakti, Karma and Raja, the difference between Self and the material<br />
            body as well as the revelation of the Ultimate Purpose of Life.
        </p><br />
      </div>

    </>
  )
}

export default About
