import React from 'react'
import Header from '../component/Header'
import Breadcrumbs from '../component/Breadcrumbs'
import Footer from '../component/Footer'

const LoginAndRegisterPages = () => {
  return (
    <section>
    <div className='container'>
      <div className="header"><Header/></div>
      <h1>Login And Register Pages</h1>
      <Breadcrumbs title={"LoginAndRegisterPages"}/> 
    
    </div>


    <footer>
        <div className='container'>
          <Footer/>
        </div>
      </footer>
    </section>
  )
}

export default LoginAndRegisterPages