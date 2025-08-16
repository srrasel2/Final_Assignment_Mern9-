import React from 'react'
import Header from '../component/Header'
import Breadcrumbs from '../component/Breadcrumbs'
import Footer from '../component/Footer'


const SingleNewsDetailsPage = () => {
  return (
    <section>
      <div className='container'>
        <Header/>
        <h1>Single News Details Page</h1>
        <Breadcrumbs title={"Contact"}/> 
      
      </div>


      <footer>
        <div className='container'>
          <Footer/>
        </div>
      </footer>
    </section>
  )
}

export default SingleNewsDetailsPage