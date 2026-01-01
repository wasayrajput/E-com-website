import React from 'react'
import './ProductDetail.css'

import pimage1 from './images/pimage1.png'
import pimage2 from './images/pimage2.png'
import pimage3 from './images/pimage3.png'
import pimage4 from './images/pimage4.png'
import pimage5 from './images/pimage5.png'
import { IoMdStar } from "react-icons/io";
import { MdMessage } from "react-icons/md";
import flag9 from './images/flag9.png';
import { FaRegHeart } from "react-icons/fa";

import pd1 from './images/pd1.png'
import pd2 from './images/pd2.png'
import pd3 from './images/pd3.jpg'
import pd4 from './images/pd4.png'
import pd5 from './images/pd5.png'

import i1 from '../main/pictures/i1.png'
import i2 from '../main/pictures/i2.png'
import i3 from '../main/pictures/i3.png'
import i4 from '../main/pictures/i4.png'
import i5 from '../main/pictures/i5.png'
import i6 from '../main/pictures/i6.png'
import rbanner from './images/rbanner.png'
import { Link } from 'react-router-dom'


const ProductDetail = () => {

    const rbannerStyle = {
        '--rbanner-image': `url(${rbanner})`
    };

  return (
    <div>
        <section>
            <div className="product-page">

  <div className="left">
    <div className="main-img">
      <img src={pimage1}/>
    </div>

    <div className="thumbs">
      <img src={pimage1}/>
      <img src={pimage2}/>
      <img src={pimage3}/>
      <img src={pimage4}/>
      <img src={pimage5}/>
    </div>
  </div>

  
  <div className="center">
    <p className="stock">✔ In stock</p>

    <h2>
      Mens Long Sleeve T-shirt Cotton Base <br/>
      Layer Slim Muscle
    </h2>

    <div className="rating">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>9.3</span>
      <span className="muted"> <MdMessage className='rmessage'/>• 32 reviews • 154 sold</span>
    </div>

    <div className="price-box">
      <div>
        <strong id='strong'>$98.00</strong>
        <p>50-100 pcs</p>
      </div>
      <div>
        <strong>$90.00</strong>
        <p>100-700 pcs</p>
      </div>
      <div>
        <strong>$78.00</strong>
        <p>700+ pcs</p>
      </div>
    </div>

    <div className="specs">
      <p><span>Price:</span> Negotiable</p>
      <p><span>Type:</span> Classic shoes</p>
      <p><span>Material:</span> Plastic material</p>
      <p><span>Design:</span> Modern nice</p>
      <p><span>Customization:</span> Customized logo and design custom packages</p>
      <p><span>Protection:</span> Refund Policy</p>
      <p><span>Warranty:</span> 2 years full warranty</p>
    </div>
  </div>

  
  <div className="right">
    <div className="supplier-card">
      <div className="supplier">
        <div className="logo2">R</div>
        <div>
          <p>Supplier</p>
          <p>Guangoi Trading LLC</p>
        </div>
      </div>

      <ul>
        <li><img src={flag9}></img> Germany, Berlin</li>
        <li> Verified Seller</li>
        <li> Worldwide shipping</li>
      </ul>

      <Link to="/cart"><button class="btn">Send inquiry</button></Link>
      <button className="btn2">Seller's profile</button>
    </div>

    <div className="save"><FaRegHeart /> Save for later</div>
  </div>

</div>

        </section>

        <section>
            <div className="details-wrap">


  <div className="left-panel">

    <div className="tabs">
      <a className="active">Description</a>
      <a>Reviews</a>
      <a>Shipping</a>
      <a>About seller</a>
    </div>

    <div className="tab-content">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.  Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, 
Quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. 
      </p>

      <table>
        <tr>
          <td>Model</td>
          <td>#8786867</td>
        </tr>
        <tr>
          <td>Style</td>
          <td>Classic style</td>
        </tr>
        <tr>
          <td>Certificate</td>
          <td>ISO-898921212</td>
        </tr>
        <tr>
          <td>Size</td>
          <td>34mm x 450mm x 19mm</td>
        </tr>
        <tr>
          <td>Memory</td>
          <td>36GB RAM</td>
        </tr>
      </table>

      <ul className="features">
        <li>Some great feature name here</li>
        <li>Lorem ipsum dolor sit amet, consectetur</li>
        <li>Duis aute irure dolor in reprehenderit</li>
        <li>Some great feature name here</li>
      </ul>
    </div>
  </div>

  
  <div className="right-panel">
    <h4>You may like</h4>

    <div className="like-item">
      <img src={pd1}/>
      <div>
        <p>Men Blazers Sets Elegant Formal</p>
        <span>$7.00 - $99.50</span>
      </div>
    </div>

    <div className="like-item">
      <img src={pd2}/>
      <div>
        <p>Men Shirt Sleeve Polo Contrast</p>
        <span>$7.00 - $99.50</span>
      </div>
    </div>

    <div className="like-item">
      <img src={pd3}/>
      <div>
        <p>Apple Watch Series Space Gray</p>
        <span>$7.00 - $99.50</span>
      </div>
    </div>

    <div className="like-item">
      <img src={pd4}/>
      <div>
        <p>Basketball Crew Socks Long Stuff</p>
        <span>$7.00 - $99.50</span>
      </div>
    </div>

    <div className="like-item">
      <img src={pd5}/>
      <div>
        <p>New Summer Men's castor T-Shirts</p>
        <span>$7.00 - $99.50</span>
      </div>
    </div>
  </div>

</div>

        </section>

        <section>
            <div className="related-section">

  <h3>Related products</h3>

  <div className="related-list">

    <div className="product">
      <div className="img-boxx">
        <img src={i1}/>
      </div>
      <p className="title">Xiaomi Redmi 8<br/>Original</p>
      <span className="price3">$32.00-$40.00</span>
    </div>

    <div className="product">
      <div className="img-boxx">
        <img src={i2}/>
      </div>
      <p className="title">Xiaomi Redmi 8<br/>Original</p>
      <span className="price3">$32.00-$40.00</span>
    </div>

    <div className="product">
      <div className="img-boxx">
        <img src={i3}/>
      </div>
      <p className="title">Xiaomi Redmi 8<br/>Original</p>
      <span className="price3">$32.00-$40.00</span>
    </div>

    <div className="product">
      <div className="img-boxx">
        <img src={i4}/>
      </div>
      <p className="title">Xiaomi Redmi 8<br/>Original</p>
      <span className="price3">$32.00-$40.00</span>
    </div>

    <div className="product">
      <div className="img-boxx">
        <img src={i5}/>
      </div>
      <p className="title">Xiaomi Redmi 8<br/>Original</p>
      <span className="price3">$32.00-$40.00</span>
    </div>

    <div className="product">
      <div className="img-boxx">
        <img src={i6}/>
      </div>
      <p className="title">Xiaomi Redmi 8<br/>Original</p>
      <span className="price3">$32.00-$40.00</span>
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

export default ProductDetail