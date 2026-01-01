import React from 'react'
import './Header.css'
import logo from './logo.png'
import { BiSolidUser } from "react-icons/bi"
import { MdMessage } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import { IoMdCart } from "react-icons/io";


const Header = () => {
  return (
    <div>
        <header class="header">
    
    
    <div class="logo">
        <img src={logo}></img>
    </div>

   
    <div class="search-box">
        <input type="text" placeholder="Search"/>
        <select>
            <option>All category</option>
        </select>
        <button>Search</button>
    </div>


    <div class="menu">
        <div><a href="#"><BiSolidUser className='icon'/>Profile</a></div>
        <div><a href="#"><MdMessage className='icon'/>Message</a></div>
        <div><a href="#"><FaHeart className='icon'/>Orders</a></div>
        <div><a href="#"><IoMdCart className='icon'/>My Cart</a></div>
    </div>

</header>
    </div>
  )
}

export default Header