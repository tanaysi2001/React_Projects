import React from 'react'
import{NavLink} from 'react-router-dom'
import './Navbar.css'

const Navbar = () => {
  return (
    <div className='navbar'>
      <NavLink to="/" className="colors" 
        
      >
        Home
      </NavLink>

      <NavLink to="/pastes" className="colors" >
       Pastes
      </NavLink>
    </div>
  )
}

export default Navbar
