import React from 'react'
import './Main.css'
import banner from './pictures/banner.png'
import { RxAvatar } from "react-icons/rx";
import Products from './Products';

import image1 from '../main/pictures/image1.png'
import image2 from '../main/pictures/image2.png'
import image3 from '../main/pictures/image3.png'
import image4 from '../main/pictures/image4.png'
import image5 from '../main/pictures/image5.png'
import { Link, NavLink } from 'react-router-dom';


const Main = (props) => {

    const bannerStyle = {
        '--banner-image': `url(${banner})`
    };   

  return (
    <div>
        <section>
            <div className="container">

    
    <div className="sidebar">
        <ul>
            
            <li><Link to='/automobiles'>Automobiles</Link></li>
            <li><Link to=''>Clothes and wear</Link></li>
            <li><Link to=''>Home interiors</Link></li>
            <li><Link to=''>Computer and tech</Link></li>
            <li><Link to=''>Tools, equipments</Link></li>
            <li><Link to=''>Sports and outdoor</Link></li>
            <li><Link to=''>Animal and pets</Link></li>
            <li><Link to=''>Machinery tools</Link></li>
            <li><Link to=''>More category</Link></li>

        </ul>
    </div>

    
    <div className="hero" style={bannerStyle}>
        <div className="text">
            <h2>Latest trending</h2>
            <h1>Electronic items</h1>
            <button>Learn more</button>
        </div>
    </div>

    
    <div className="right">
        <div className="profile-box">
           <div className='profile-greeting'> 
            <RxAvatar className="profile-img"/>
            <p><strong>Hi, user</strong><br/>let's get stated</p>
            </div>
            <button className="blue-btn">Join now</button>
            <button className="white-btn">Log in</button>
        </div>

        <div className="offer orange">
            <p>Get US $10 off<br/>with a new supplier</p>
        </div>

        <div className="offer teal">
            <p>Send quotes with<br/>supplier preferences</p>
        </div>
    </div>

</div>
        </section>

        <section>

    <div className='sale-section'>

        <div className='deal-info'>
            <h2>Deals and offers</h2>
            <p className='sub'>Hygiene equipments</p>

            <div className='timer'>
                <div className='time-box'>
                    <span>04</span>
                    <small>Days</small>
                </div>
                <div className='time-box'>
                    <span>13</span>
                    <small>Hours</small>
                </div>
                <div className='time-box'>
                    <span>34</span>
                    <small>Min</small>
                </div>
                <div className='time-box'>
                    <span>56</span>
                    <small>Sec</small>
                </div>
            </div>
        </div>

        <div className='products'>

            <div className='product wasay'>
                <img src={image1}></img>
                <p>Smart Watches</p>
                <span className='discount'>-25%</span>
            </div>


            <div className='product'>
                <img src={image2}></img>
                <p>Laptops</p>
                <span className='discount'>-15%</span>
            </div>

            <div className='product'>
                <img src={image3}></img>
                <p>GoPro cameras</p>
                <span className='discount'>-40%</span>
            </div>

            <div className='product'>
                <img src={image4}></img>
                <p>Headphones</p>
                <span className='discount'>-25%</span>
            </div>

            <div className='product'>
                <img src={image5}></img>
                <p>Canon cameras</p>
                <span className='discount'>-25%</span>
            </div>
        </div>

        
    </div>
        </section>

       

        
    </div>
  )
}

export default Main