import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function GitaChapters() {
  const apiKey = process.env.REACT_APP_GITAKEY;
  const apiUrl = "https://bhagavad-gita3.p.rapidapi.com/v2/chapters/?skip=0&limit=18";
  const [data,setData] = useState([]);
  useEffect(()=>{
    fetch(apiUrl,{
      headers:{
        "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
        "x-rapidapi-key": apiKey
      }
    }).then(res=>res.json()).then(res=>setData(res));
  },[])

  return (
    <>
      <div className='chap'><i className="bi bi-file-earmark-text"></i> GitaChapters <i className="bi bi-file-earmark-text"></i></div>
      <div className='row mb-5 g-4'>
        {
          data?.map((d)=>(
            <div class="card col-md-6 mb-4">
              <div class="card-body g-4">
                <h5 class="card-title"> Chapters Name: {d.name}</h5>
                <h5 class="card-title">Translate Into English: {d.name_transliterated}</h5>

                <p class="card-text">
                   Summary: {d.chapter_summary}
                </p>
                <p><h4>Verses Count: {d.verses_count}</h4></p>
                <Link to={"/chapter/"+d.id} class="btn btn-primary">Explore Chapter</Link>
              </div>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default GitaChapters