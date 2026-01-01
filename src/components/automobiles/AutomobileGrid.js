import React from 'react'
import './AutomobileGrid.css'

import { useState } from "react";
import { MdKeyboardArrowDown } from "react-icons/md";
import { IoGridSharp } from "react-icons/io5";
import { FaThList } from "react-icons/fa";
import { IoMdStar } from "react-icons/io";
import { NavLink } from 'react-router-dom';

import item1 from './pictures/item1.png'
import item2 from './pictures/item2.png'
import item3 from './pictures/item3.png'
import item4 from './pictures/item4.png'
import item5 from './pictures/item5.png'
import item6 from './pictures/item6.png'
import { FaRegHeart } from "react-icons/fa";

const AutomobileGrid = () => {

    const [open, setOpen] = useState({
    category: true,
    brand: true,
    features: true,
    price: true,
    condition: true,
    rating: true,
  });

  const toggle = (key) => {
    setOpen({ ...open, [key]: !open[key] });
  };

  return (
    <div className='automobile'>
        <section>
            <div className="sidebar2">

      <div className="filter-box">
        <div className="filter-title" onClick={() => toggle("category")}>
          <h4>Category</h4>
          <span className={open.category ? "arrow open" : "arrow"}><MdKeyboardArrowDown /></span>
        </div>
        {open.category && (
          <div className="filter-content">
            <p>Mobile accessory</p>
            <p>Electronics</p>
            <p>Smartphones</p>
            <p>Modern tech</p>
            <a href="#">See all</a>
          </div>
        )}
      </div>


      <div className="filter-box">
        <div className="filter-title" onClick={() => toggle("brand")}>
          <h4>Brands</h4>
          <span className={open.brand ? "arrow open" : "arrow"}><MdKeyboardArrowDown /></span>
        </div>
        {open.brand && (
          <div className="filter-content">
            <label><input type="checkbox" /> Samsung</label>
            <label><input type="checkbox" /> Apple</label>
            <label><input type="checkbox" /> Huawei</label>
            <label><input type="checkbox" /> Pocco</label>
            <label><input type="checkbox" /> Lenovo</label>
            <a href="#">See all</a>
          </div>
        )}
      </div>


      <div className="filter-box">
        <div className="filter-title" onClick={() => toggle("features")}>
          <h4>Features</h4>
          <span className={open.features ? "arrow open" : "arrow"}><MdKeyboardArrowDown /></span>
        </div>
        {open.features && (
          <div className="filter-content">
            <label><input type="checkbox" /> Metallic</label>
            <label><input type="checkbox" /> Plastic cover</label>
            <label><input type="checkbox" /> 8GB Ram</label>
            <label><input type="checkbox" /> Super power</label>
            <label><input type="checkbox" /> Large Memory</label>
            <a href="#">See all</a>
          </div>
        )}
      </div>


      <div className="filter-box">
        <div className="filter-title" onClick={() => toggle("price")}>
          <h4>Price range</h4>
          <span className={open.price ? "arrow open" : "arrow"}><MdKeyboardArrowDown /></span>
        </div>
        {open.price && (
          <div className="filter-content">
            <input type="range" />
            <input type="range" />
            <div className="price-inputs">
              <input type="number" placeholder="Min" />
              <input type="number" placeholder="Max" />
            </div>
            <button className="apply-btn">Apply</button>
          </div>
        )}
      </div>


      <div className="filter-box">
        <div className="filter-title" onClick={() => toggle("condition")}>
          <h4>Condition</h4>
          <span className={open.condition ? "arrow open" : "arrow"}><MdKeyboardArrowDown /></span>
        </div>
        {open.condition && (
          <div className="filter-content">
            <label><input type="radio" name="c" /> Any</label>
            <label><input type="radio" name="c" /> Refurbished</label>
            <label><input type="radio" name="c" /> Brand new</label>
            <label><input type="radio" name="c" /> Old items</label>
          </div>
        )}
      </div>


      <div className="filter-box">
        <div className="filter-title" onClick={() => toggle("rating")}>
          <h4>Ratings</h4>
          <span className={open.rating ? "arrow open" : "arrow"}><MdKeyboardArrowDown /></span>
        </div>
        {open.rating && (
          <div className="filter-content">
            <label><input type="checkbox" /> <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /></label>
            <label><input type="checkbox" /> <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /></label>
            <label><input type="checkbox" /> <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /></label>
            <label><input type="checkbox" /> <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /></label>
          </div>
        )}
      </div>

    </div>
        </section>

        <section>
            <div class="top-filter">

  <div class="left-text">
    12,911 items in <span>Mobile accessory</span>
  </div>

  <div class="right-controls">

    <label class="verified">
      <input type="checkbox"/>
      Verified only
    </label>

    <select class="sort">
      <option>Featured</option>
      <option>Newest</option>
      <option>Price: Low to High</option>
      <option>Price: High to Low</option>
    </select>
    
    <div className='views-icons'>
    <div class="view-icons">
      <div ><NavLink to='/automobile/grid'><IoGridSharp className='icon'/></NavLink></div>

    </div>

    <div class="view-icons2">
        
      <div><NavLink to='/automobiles'><FaThList class="icon"/></NavLink></div>
    </div>
    </div>

  </div>
</div>   






  
            <div class="grid-container">

<div class="product-card">
  <div class="img-box2">
    <img src={item1} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>
 
<div class="product-card">
  <div class="img-box2">
    <img src={item2} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>

<div class="product-card">
  <div class="img-box2">
    <img src={item3} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>

<div class="product-card">
  <div class="img-box2">
    <img src={item4} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>

 <div class="product-card">
  <div class="img-box2">
    <img src={item1} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>

 <div class="product-card">
  <div class="img-box2">
    <img src={item6} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>

 <div class="product-card">
  <div class="img-box2">
    <img src={item1} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>

 <div class="product-card">
  <div class="img-box2">
    <img src={item2} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>

 <div class="product-card">
  <div class="img-box2">
    <img src={item3} alt="product"/>
  </div>

  <div class="card-body">
    <div class="price-row">
      <span class="new2">$99.50</span>
      <span class="old2">$1128.00</span>

      <div class="wishlist2"><FaRegHeart /></div>
    </div>

    <div class="rating2">
      <IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar /><IoMdStar />
      <span>7.5</span>
    </div>
    <p class="title">
      GoPro HERO6 4K Action<br/>Camera - Black
    </p>
  </div>
 </div>
 
 </div>




        </section>

    </div>
  )
}

export default AutomobileGrid