import './gita.css'
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter,Router } from "react-router-dom";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Quotes from "./Pages/Quotes";
import Donate from "./Pages/Donate";
import { Routes, Route, Link } from "react-router-dom";
import Layout from "./Components/Layout";
import GitaChapterDetail from "./Pages/GitaChapterDetail";
import GitaChapters from "./Pages/GitaChapters";
import Verses from "./Pages/Verses";
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   <>
     
     <BrowserRouter>
         <Routes>
            <Route path="/" element={<Layout/>}>
                <Route index element={<Home/>}/>
                <Route path="home" element={<Home/>}/>
                <Route path="about" element={<About/>}/>
                <Route path="quotes" element={<Quotes/>}/>
                <Route path='/chapters' element={<GitaChapters/>}/>      
                <Route path='/chapter/:id' element={<GitaChapterDetail/>}/>
                <Route path='/chapter/:id/verses/:verseId' element={<Verses/>}/>
                <Route path="donate" element={<Donate/>}/>
            </Route>
         </Routes>
     </BrowserRouter>
   </>
);

