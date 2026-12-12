import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';
function GitaChapterDetail() {
  const {id} = useParams();
  const apiKey = process.env.REACT_APP_GITAKEY;
  const apiChapterUrl = "https://bhagavad-gita3.p.rapidapi.com/v2/chapters/"+id+"/";
  const [data,setData] = useState({});

  const apiVersesUrl = "https://bhagavad-gita3.p.rapidapi.com/v2/chapters/"+id+"/verses/";
  const [verses,setVerses] = useState([]);

  useEffect(()=>{
      fetch(apiChapterUrl,{
        headers:{
          "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
          "x-rapidapi-key": apiKey
        }
      }).then(res=>res.json()).then(res=>setData(res));

      fetch(apiVersesUrl,{
        headers:{
          "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
          "x-rapidapi-key": apiKey
        }
      }).then(res=>res.json()).then(res=>setVerses(res));
    },[id,apiKey]);
    
  return (
    <>
        <nav className="navbar navbar-expand-lg shadow-sm" style={{marginTop:'-60px'}}>
       <div className="container-fluid">

     <div className="gitaa">
      <div className='row'>
        <div className='col-md-2'>
      <Link className="navbar-brand" to="/home" style={{color:'black'}}><Link to='/home'><i class="bi bi-house-door-fill" style={{marginLeft:'18px',color:'orange'}}></i></Link><br/>Home</Link>
      </div>
      <div className='col-md-2'>
        <Link className="navbar-brand" to="/chapters" style={{color:'black'}}><i className="bi bi-file-earmark-text" style={{color:'orange',marginLeft:'75px'}}></i><br/><span style={{ marginLeft:'40px'}}>Chapters</span></Link>
      </div>
       <div className='col-md-2'>
        <Link className="navbar-brand" to="/chapters" style={{color:'black'}}><i class="bi bi-book" style={{color:'orange',marginLeft:'139px'}}></i><br/><span style={{ marginLeft:'110px'}}>Content</span></Link>
      </div>
      <div className='col-md-2'>
        <Link className="navbar-brand" to="/chapters" style={{color:'black'}}><span style={{marginLeft:'199px',color:'orange'}}>Aa</span><br/><span style={{ marginLeft:'160px'}}>Appearance</span></Link>
      </div>
    </div>
    </div>
        <input className="search-box" style={{marginLeft:'530px'}} type="search" placeholder="Search"/>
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
        </div>
</nav>
       
      <h1 style={{textAlign:'center',marginBottom:'20px',color:'orange',marginTop:'50px'}}>Chapter  {data.id}</h1>
      <h1 style={{textAlign:'center',marginBottom:'20px'}}> {data.name}</h1>
      <h1 style={{textAlign:'center',marginBottom:'20px'}}> {data.name_transliterated}</h1>
      <p>{data.chapter_summary}</p>

      <div className='container'>
        {
          verses?.map((d,verseID)=>(
            <div className='row m-2 p-2'>
              <div class="card col-12 border border-primary">
                <div class="card-body">
                  <h5 class="card-title " style={{color:'orange'}}>Verses {verseID+1}  {d.description}</h5>
                  <ul>
                  {
                    d.translations?.map((t,translationID)=>(
                      <li>{translationID+1} -{t.description}</li>
                    ))
                  }
                  </ul>
                <Link to={"/chapter/"+data.id+"/verses/"+(verseID+1)} class="btn btn-primary">Explore Verses</Link>
                
                </div>
              </div>
            </div>
          ))
        }
      </div>
    </>
  )
}

export default GitaChapterDetail