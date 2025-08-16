import React from 'react'
import { Link } from 'react-router-dom'

export const Breadcrumbs = ({title}) => {
  return (
    <section>
      <nav>
        <ol className="breadcrumb">
            <li className="breadcrumb-item"><Link to="/">Home</Link></li>
            <li className="breadcrumb-item active" aria-current="page">{title}</li>
        </ol>
    </nav>  
    </section>
  )
}
export default Breadcrumbs