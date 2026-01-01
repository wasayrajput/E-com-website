import React from 'react'
import './Header2.css'
import { IoIosMenu } from "react-icons/io";

const Header2 = () => {
  return (
    <div>
        <div className='panel'>


            <div className='panel-ops'>
                <p className='bars'><IoIosMenu/></p>
                <p>All category</p>
                <p>Hot offers</p>
                <p>Gift boxes</p>
                <p>Projects</p>
                <p>Menu items</p>
                <p>
                 <select>
                   <option>Help</option>
                 </select></p>
                
            </div>

            <div className='panel-deals'>
                <select>
                   <option>English, USD</option>
                 </select>
            </div>

            <div className='panel-deals'>
                <select>
                   <option>Ship to</option>
                 </select>
            </div>
        </div>
    </div>
  )
}

export default Header2