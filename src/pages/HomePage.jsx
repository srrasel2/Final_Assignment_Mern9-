import React from 'react'
import Header from "../component/Header"
import Footer from '../component/Footer'
import Breadcrumbs from "../component/Breadcrumbs"
import { useState, useEffect } from "react"

function HomePage() {

   const [dailyNews, setdailyNews] = useState ([]); 

 useEffect(() => {
  fetch("https://newsdata.io/api/1/sources?country=BD&apikey=pub_4720d91394604889b3a3ca625edbfed7")
    .then((res) => res.json())
    .then((data) => {
      setdailyNews(data.results); // ✅ update this based on actual response
    });
}, []);

  return (
    <section>
      <div className='container'>
        <div className="header"><Header/></div>
        <Breadcrumbs title={"Home Page"}/> 
        <div className="content_area">
          <div className="row"><div className="col-md-12"><h2>Top 6 News</h2></div></div>
          <div className="row">

          {dailyNews.slice(0, 6).map((dailyNew, index) => (
          <div className="col-md-6" key={index}>
            <div className="news_card">
              <h3>{dailyNew.name}</h3>
              <p>{dailyNew.description}</p>
              </div>
          </div>
          ))}
 
          </div>
        </div>        
      </div>

      <footer>
        <div className='container'>
          <Footer/>
        </div>
      </footer>
    </section>
    
    
  )
  
}

export default HomePage