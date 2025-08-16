import React from 'react'
import { useState, useEffect } from "react"

const Footer = () => {

    const footerDivs = [1, 2, 3, 4];


  return (
    <section>
        <div className='container'>
            <div className='row'>


                 {footerDivs.map((_, index) => (
                    
                <div className='col-md-3'>
                    <div className='footer_card'>
                        <h3>Lorem Ipsum Doloer</h3>
                        <ul>
                            <li><a href=''>Link</a></li>
                            <li><a href=''>Link</a></li>
                            <li><a href=''>Link</a></li>
                            <li><a href=''>Link</a></li>
                        </ul>
                    </div>
                </div>               
                 ))}
                
            </div>
        </div>
        
    </section>
  )
}

export default Footer