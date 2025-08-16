import React from 'react';
import Footer from '../component/Footer';
import Header from '../component/Header'

const Error = () => {
    return (
        <section>
        <div className='container'>
            <div className="header"><Header/></div>
            <h1>Error find out</h1>    
        </div>
        
        
        <footer>
        <div className='container'>
          <Footer/>
        </div>
      </footer>
        </section>
    );
};

export default Error;