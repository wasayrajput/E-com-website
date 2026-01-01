import React from 'react'
import './Products.css'

const Products = (props) => {

    const sbannerStyle = {
    '--sbanner-image': `url(${props.bannerImg})`
     }


  return (
    <div>
        <section>
            <div className="container2">

    <div className="left-box" style={sbannerStyle}>
        
        <h2>{props.bannerHeading}</h2>
        <button>Source now</button>
    </div>

    <div className="grid">
        
        <div className="card">
            <h3>{props.heading1}</h3>
            <p>From<br/><span>USD {props.rate1}</span></p>
            <img src={props.img1} alt=""/>
        </div>

        <div className="card">
            <h3>{props.heading2}</h3>
            <p>From<br/><span>USD {props.rate2}</span></p>
            <img src={props.img2} alt=""/>
        </div>

        <div className="card">
            <h3>{props.heading3}</h3>
            <p>From<br/><span>USD {props.rate3}</span></p>
            <img src={props.img3} alt=""/>
        </div>

        <div className="card">
            <h3>{props.heading4}</h3>
            <p>From<br/><span>USD {props.rate4}</span></p>
            <img src={props.img4} alt=""/>
        </div>

        <div className="card">
            <h3>{props.heading5}</h3>
            <p>From<br/><span>USD {props.rate5}</span></p>
            <img src={props.img5} alt=""/>
        </div>

        <div className="card">
            <h3>{props.heading6}</h3>
            <p>From<br/><span>USD {props.rate6}</span></p>
            <img src={props.img6} alt=""/>
        </div>

        <div className="card">
            <h3>{props.heading7}</h3>
            <p>From<br/><span>USD {props.rate7}</span></p>
            <img src={props.img7} alt=""/>
        </div>

        <div className="card">
            <h3>{props.heading8}</h3>
            <p>From<br/><span>USD {props.rate8}</span></p>
            <img src={props.img8} alt=""/>
        </div>

    </div>
</div>

        </section>
    </div>
  )
}

export default Products