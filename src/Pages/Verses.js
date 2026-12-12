import React,{useEffect,useState} from 'react'
import { useParams } from 'react-router-dom'
import { Link } from 'react-router-dom';
function Verses() {
    const {id} = useParams();
  const apiKey = process.env.REACT_APP_GITAKEY;
  const apiChapterUrl = "https://bhagavad-gita3.p.rapidapi.com/v2/chapters/"+id+"/";
  const [data,setData] = useState({});

  const apiVersesUrl = "https://bhagavad-gita3.p.rapidapi.com/v2/chapters/"+id+"/verses/";
  const [verses,setVerses] = useState([]);


  const apiparVersesUrl = "https://bhagavad-gita3.p.rapidapi.com/v2/chapters/"+id+"/verses/"+id+"/";
  const [parverses,setParverses] = useState({});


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

    fetch(apiparVersesUrl,{
        headers:{
          "x-rapidapi-host": "bhagavad-gita3.p.rapidapi.com",
          "x-rapidapi-key": apiKey
        }
      }).then(res=>res.json()).then(res=>setParverses(res));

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

       
               <div className='container'>
                 <div className='row'>
                    text: {parverses.text}
                    number{parverses.verse_number}
                  </div>    
                 
                    </div>     
    </>
  )
}

export default Verses
