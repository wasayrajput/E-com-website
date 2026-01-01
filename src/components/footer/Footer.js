import React from 'react'
import './Footer.css'
import logo from '../header/logo.png'
import { FaFacebookF } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { FaLinkedinIn } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import apps from './apps-btn.png'
import flag3 from '../main/pictures/flag3.png'

const Footer = () => {
  return (
    <div>
        <footer className="footer">
    
    <div className="footer-container">

        <div className="footer-col brand">
            <div className="logo">
                <img src={logo}></img>
            </div>
            <p>Best information about the company<br/>gies here but now lorem ipsum is</p>

            <div className="social">
                <a href="#"><FaFacebookF /></a>
                <a href="#"><FaTwitter /></a>
                <a href="#"><FaLinkedinIn /></a>
                <a href="#"><FaInstagram /></a>
                <a href="#"><FaYoutube /></a>
            </div>
        </div>

       
        <div className="footer-col">
            <h3>About</h3>
            <a href="#">About Us</a>
            <a href="#">Find store</a>
            <a href="#">Categories</a>
            <a href="#">Blogs</a>
        </div>

        
        <div className="footer-col">
            <h3>Partnership</h3>
            <a href="#">About Us</a>
            <a href="#">Find store</a>
            <a href="#">Categories</a>
            <a href="#">Blogs</a>
        </div>

        
        <div className="footer-col">
            <h3>Information</h3>
            <a href="#">Help Center</a>
            <a href="#">Money Refund</a>
            <a href="#">Shipping</a>
            <a href="#">Contact us</a>
        </div>

       
        <div className="footer-col">
            <h3>For users</h3>
            <a href="#">Login</a>
            <a href="#">Register</a>
            <a href="#">Settings</a>
            <a href="#">My Orders</a>
        </div>

        
        <div className="footer-col app">
            <h3>Get app</h3>
            <img src={apps} alt="App Store" className="app-btn"/>
        </div>

    </div>

    <div className="bottom">
        <p>© 2023 Ecommerce.</p>
        <div class="language">
            <img src={flag3}></img>
          <select>            
            <option>English</option>
          </select>
        </div>
    </div>

</footer>
    </div>
  )
}

export default Footer