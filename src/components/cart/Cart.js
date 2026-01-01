import React from 'react'
import './Cart.css'

import pd1 from '../productDetails/images/pd1.png'
import pd2 from '../productDetails/images/pd2.png'
import pd3 from '../productDetails/images/pd3.jpg'
import payment1 from './pictures/payment1.png'
import payment2 from './pictures/payment2.png'
import payment3 from './pictures/payment3.png'
import payment4 from './pictures/payment4.png'
import payment5 from './pictures/payment5.png'

import { IoMdLock } from "react-icons/io";
import { MdMessage } from "react-icons/md";
import { CiDeliveryTruck } from "react-icons/ci";

import image1 from '../main/pictures/image1.png'
import image2 from '../main/pictures/image2.png'
import image3 from '../main/pictures/image3.png'
import image4 from '../main/pictures/image4.png'
import { IoMdCart } from "react-icons/io";
import rbanner from '../productDetails/images/rbanner.png'



const Cart = () => {

     const rbannerStyle = {
        '--rbanner-image': `url(${rbanner})`
    };


  return (
    <div>
        <section className='section2'>
            <h2>My cart (3)</h2>
            <div className="container6">

    <div className="cart-wrapper">

        
        <div className="cart-items">

            
            <div className="cart-item">
                <img src={pd1} alt=""/>
                <div class="item-info">
                    <h4>T-shirts with multiple colors, for men and lady</h4>
                    <p>Size: medium, Color: blue, Material: Plastic</p>
                    <p className="seller">Seller: Artel Market</p>
                    <div className="actions">
                        <button className="remove">Remove</button>
                        <button className="save">Save for later</button>
                    </div>
                </div>
                <div className="item-right">
                    <span className="price">$78.99</span>
                    <select className='select2'>
                        <option>Qty: 9</option>
                    </select>
                </div>
            </div>

          
            <div className="cart-item">
                <img src={pd2} alt=""/>
                <div className="item-info">
                    <h4>T-shirts with multiple colors, for men and lady</h4>
                    <p>Size: medium, Color: blue, Material: Plastic</p>
                    <p className="seller">Seller: Best factory LLC</p>
                    <div className="actions">
                        <button className="remove">Remove</button>
                        <button className="save">Save for later</button>
                    </div>
                </div>
                <div className="item-right">
                    <span className="price">$39.00</span>
                    <select className='select2'>
                        <option>Qty: 3</option>
                    </select>
                </div>
            </div>

           
            <div className="cart-item">
                <img src={pd3} alt=""/>
                <div className="item-info">
                    <h4>T-shirts with multiple colors, for men and lady</h4>
                    <p>Size: medium, Color: blue, Material: Plastic</p>
                    <p className="seller">Seller: Artel Market</p>
                    <div className="actions">
                        <button className="remove">Remove</button>
                        <button className="save">Save for later</button>
                    </div>
                </div>
                <div className="item-right">
                    <span className="price">$170.50</span>
                    <select className='select2'>
                        <option>Qty: 1</option>
                    </select>
                </div>
            </div>

            <div className="bottom-actions">
                <button className="back">← Back to shop</button>
                <button className="remove-all">Remove all</button>
            </div>

        </div>

        
        <div className="summary">
            <h4>Have a coupon?</h4>
            <div className="coupon2">
                <input type="text" placeholder="Add coupon"/>
                <button>Apply</button>
            </div>

            <div className="summary-details">
                <div className='sdetail'>
                    <p>Subtotal: <span>$1403.97</span></p>
                <p className='disc'>Discount: <span>- $60.00</span></p>
                <p className="tax">Tax: <span>+ $14.00</span></p>
                </div>
                <hr/>
                <p className="total3">Total <span>$1357.97</span></p>
                 <button className="checkout">Checkout</button>

                 <div className="payments">
                <div><img src={payment1}/></div>
                <div><img src={payment2}/></div>
                <div><img src={payment3}/></div>
                <div><img src={payment4}/></div>
                <div><img src={payment5}/></div>
            </div>

            </div>

           

            
        </div>

    </div>
</div>
        </section>

        <section>
            <div className="info-bar">
    <div className="info-item">
        <div className="icon3"><IoMdLock /></div>
        <div className="text">
            <h4>Secure payment</h4>
            <p>Have you ever finally just</p>
        </div>
    </div>

    <div className="info-item">
        <div className="icon3"><MdMessage /></div>
        <div className="text">
            <h4>Customer support</h4>
            <p>Have you ever finally just</p>
        </div>
    </div>

    <div className="info-item">
        <div className="icon3"><CiDeliveryTruck /></div>
        <div className="text">
            <h4>Free delivery</h4>
            <p>Have you ever finally just</p>
        </div>
    </div>
</div>
        </section>

        <section>
            <div className="saved-container">
    <h3>Saved for later</h3>

    <div className="saved-grid">

        
        <div className="saved-card">
            <div className="img-box3">
                <img src={image1} alt=""/>
            </div>
            <h4>$99.50</h4>
            <p>GoPro HERO6 4K Action Camera - Black</p>
            <button className="move-btn2">
                <IoMdCart /> Move to cart
            </button>
        </div>

        
        <div className="saved-card">
            <div className="img-box3">
                <img src={image2} alt=""/>
            </div>
            <h4>$99.50</h4>
            <p>GoPro HERO6 4K Action Camera - Black</p>
            <button className="move-btn2">
                <IoMdCart /> Move to cart
            </button>
        </div>

        
        <div className="saved-card">
            <div className="img-box3">
                <img src={image3} alt=""/>
            </div>
            <h4>$99.50</h4>
            <p>GoPro HERO6 4K Action Camera - Black</p>
            <button className="move-btn2">
                <IoMdCart /> Move to cart
            </button>
        </div>

       
        <div className="saved-card">
            <div className="img-box3">
                <img src={image4} alt=""/>
            </div>
            <h4>$99.50</h4>
            <p>GoPro HERO6 4K Action Camera - Black</p>
            <button className="move-btn2">
                <IoMdCart /> Move to cart
            </button>
        </div>

    </div>
</div>

<div className='rbanner' style={rbannerStyle}>
    <div>
        <h2>Super discount on more than 100 USD</h2>
    <p>Have you ever finally just write dummy info</p>
    </div>
    <button>Shop now</button>
</div>

        </section>
    </div>
  )
}

export default Cart