import React from 'react'
import './Hero.css'
import banner2 from '../pictures/banner2.jpg'

import i1 from '../pictures/i1.png'
import i2 from '../pictures/i2.png'
import i3 from '../pictures/i3.png'
import i4 from '../pictures/i4.png'
import i5 from '../pictures/i5.png'
import i6 from '../pictures/i6.png'
import i7 from '../pictures/i7.png'
import i8 from '../pictures/i8.png'
import i9 from '../pictures/i9.png'

import s1 from '../pictures/s1.png'
import s2 from '../pictures/s2.png'
import s3 from '../pictures/s3.png'
import s4 from '../pictures/s4.png'
import { IoSearchSharp } from "react-icons/io5";
import { MdOutlineInventory2 } from "react-icons/md";
import { MdOutlineSend } from "react-icons/md";
import { MdOutlineSecurity } from "react-icons/md";

import flag1 from '../pictures/flag1.png'
import flag2 from '../pictures/flag2.png'
import flag3 from '../pictures/flag3.png'
import flag4 from '../pictures/flag4.png'
import flag5 from '../pictures/flag5.png'
import flag6 from '../pictures/flag6.png'
import flag7 from '../pictures/flag7.png'
import flag8 from '../pictures/flag8.png'
import flag9 from '../pictures/flag9.png'
import flag10 from '../pictures/flag10.png'
import { Link } from 'react-router-dom'


const Hero = () => {

    const banner2Style = {
    '--banner2-image': `url(${banner2})`
}

  return (
    <div>
        <section>

        <div className='banner' style={banner2Style}>

            <div className='heading'>
                <h2>An easy way to send requests to all suppliers</h2>
                <p>Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt.</p>
            </div>

            <div className='form-card'>
                <h2>Send quote to suppliers</h2>

                <form className="form-box">
                <div className="form-group">
                    <input type="text" placeholder="What item you need?" className="text-input large-input"/>
                </div>

                <div className="form-group">
                    <textarea placeholder="Type more details" rows="4" className="text-input large-input"></textarea>
                </div>

                <div className="form-group quantity-group">
                    <input type="number" placeholder="Quantity" className="text-input quantity-input"/>

                    <select className='unit-dropdown'>
                        <option>Pcs</option>
                    </select>
                </div>

                <button type="submit" className="send-button">Send inquiry</button>
            </form>
            </div>

        </div>
        </section>

        <section>
            <div className="container3">
  <h2>Recommended items</h2>

  <div className="items">
     
     <Link to='/product-detail'>
    <div className="card2">
      <img src={i1} alt=""/>
      <h3>$10.30</h3>
      <p>T-shirts with multiple colors, for men</p>
    </div>
    </Link>

    <div className="card2">
      <img src={i2} alt=""/>
      <h3>$10.30</h3>
      <p>Jeans shorts for men blue color</p>
    </div>

    <div className="card2">
      <img src={i3} alt=""/>
      <h3>$12.50</h3>
      <p>Brown winter coat medium size</p>
    </div>

    <div className="card2">
      <img src={i4} alt=""/>
      <h3>$34.00</h3>
      <p>Jeans bag for travel for men</p>
    </div>

    <div className="card2">
      <img src={i5} alt=""/>
      <h3>$99.00</h3>
      <p>Leather wallet</p>
    </div>

    <div className="card2">
      <img src={i6} alt=""/>
      <h3>$9.99</h3>
      <p>Canon camera black, 100x zoom</p>
    </div>

    <div className="card2">
      <img src={i7} alt=""/>
      <h3>$8.99</h3>
      <p>Headset for gaming with mic</p>
    </div>

    <div className="card2">
      <img src={i5} alt=""/>
      <h3>$10.30</h3>
      <p>Smartwatch silver color modern</p>
    </div>

    <div className="card2">
      <img src={i8} alt=""/>
      <h3>$10.30</h3>
      <p>Blue wallet for men leather material</p>
    </div>

    <div className="card2">
      <img src={i9} alt=""/>
      <h3>$80.95</h3>
      <p>Jeans bag for travel for men</p>
    </div>

  </div>
</div>
        </section>

        <section>
            <div className="container4">
  <h2>Our extra services</h2>

  <div className="services">

    <div className="service-card">
      <div className="img-box">
        <img src={s1} alt=""/>
        <div className="icon"><IoSearchSharp /></div>
      </div>
      <p>Source from<br/>Industry Hubs</p>
    </div>

    <div className="service-card">
      <div className="img-box">
        <img src={s2} alt=""/>
        <div className="icon"><MdOutlineInventory2 /></div>
      </div>
      <p>Customize Your<br/>Products</p>
    </div>

    <div className="service-card">
      <div className="img-box">
        <img src={s3} alt=""/>
        <div className="icon"><MdOutlineSend /></div>
      </div>
      <p>Fast, reliable shipping<br/>by ocean or air</p>
    </div>

    <div className="service-card">
      <div className="img-box">
        <img src={s4} alt=""/>
        <div className="icon"><MdOutlineSecurity /></div>
      </div>
      <p>Product monitoring<br/>and inspection</p>
    </div>

  </div>
</div>
        </section>

        <section>
            <div className="container5">
  <h2>Suppliers by region</h2>

  <div className="regions">

    <div className="region">
      <img src={flag1}></img>
      <div>
        <strong>Arabic Emirates</strong>
        <p>shopname.ae</p>
      </div>
    </div>

    <div className="region">
      <img src={flag2}></img>
      <div>
        <strong>Australia</strong>
        <p>shopname.ae</p>
      </div>
    </div>

    <div className="region">
      <img src={flag3}></img>
      <div>
        <strong>United States</strong>
        <p>shopname.ae</p>
      </div>
    </div>

    <div className="region">
      <img src={flag4}></img>
      <div>
        <strong>Russia</strong>
        <p>shopname.ru</p>
      </div>
    </div>

    <div className="region">
      <img src={flag5}></img>
      <div>
        <strong>Italy</strong>
        <p>shopname.it</p>
      </div>
    </div>

    <div className="region">
      <img src={flag6}></img>
      <div>
        <strong>Denmark</strong>
        <p>denmark.com.dk</p>
      </div>
    </div>

    <div className="region">
      <img src={flag7}></img>
      <div>
        <strong>France</strong>
        <p>shopname.com.fr</p>
      </div>
    </div>

    <div className="region">
      <img src={flag8}></img>
      <div>
        <strong>Arabic Emirates</strong>
        <p>shopname.ae</p>
      </div>
    </div>

    <div className="region">
      <img src={flag9}></img>
      <div>
        <strong>China</strong>
        <p>shopname.ae</p>
      </div>
    </div>

    <div className="region">
      <img src={flag10}></img>
      <div>
        <strong>Great Britain</strong>
        <p>shopname.co.uk</p>
      </div>
    </div>

  </div>
</div>
        </section>

    </div>
  )
}

export default Hero