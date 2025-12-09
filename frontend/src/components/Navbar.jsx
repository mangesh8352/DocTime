import React from 'react' 
import { assets } from '../assets/assets_frontend/assets'
import { NavLink } from 'react-router-dom'
import { Button } from "@/components/ui/button"


const Navbar = () => {
  return (
    <div>
      <img src={assets.logo} alt="" />
      <ul>
        <NavLink >
          <li>HOME</li>
          <hr />
        </NavLink>
        <NavLink >
          <li>ALL DOCTORS</li>
          <hr />
        </NavLink>
        <NavLink >
          <li>ABOUT</li>
          <hr />
        </NavLink>
        <NavLink >
          <li>CONTACT</li>
          <hr />
        </NavLink>
      </ul>
      <div>
        <Button>Create account</Button>
        
      </div>
    </div>
  )
}

export default Navbar