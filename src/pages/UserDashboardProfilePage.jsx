import React from 'react'
import Header from '../component/Header'
import Breadcrumbs from '../component/Breadcrumbs'
import Footer from '../component/Footer'

const UserDashboardProfilePage = () => {
  return (
    <section>
      <div className='container'>
        <Header/>
        <h1>User Dashboard Profile Page</h1>
        <Breadcrumbs title={"User Dashboard Profile Page"}/>
      </div>

      <footer>
        <div className='container'>
          <Footer/>
        </div>
      </footer>
    </section>
  )
}

export default UserDashboardProfilePage