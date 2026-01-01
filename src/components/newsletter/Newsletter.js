import React from 'react'
import './Newsletter.css'
import { MdOutlineMail } from "react-icons/md";

const Newsletter = () => {
  return (
    <div>
        <section>
            <div className="newsletter-section">
        <h2 className="newsletter-title">Subscribe on our newsletter</h2>
        <p className="newsletter-description">Get daily news on upcoming offers from many suppliers all over the world</p>

        <form className="newsletter-form">

            <div className='inputBox'>
              <span><MdOutlineMail /></span>
              <input type='email' placeholder='Email'></input>
            </div>

            <input type='submit' value='Subscribe' className='btn1'></input>
        </form>
    </div>
        </section>
    </div>
  )
}

export default Newsletter