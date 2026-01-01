import './App.css';
import Footer from './components/footer/Footer';
import Header from './components/header/Header';
import Header2 from './components/header2/Header2';
import Main from './components/main/Main';
import Products from './components/main/Products';
import Hero from './components/main/hero section/Hero'

import sbanner1 from './components/main/pictures/sbanner1.jpg'
import sbanner2 from './components/main/pictures/sbanner2.png'
import p1 from './components/main/pictures/p1.png'
import p2 from './components/main/pictures/p2.png'
import p3 from './components/main/pictures/p3.png'
import p4 from './components/main/pictures/p4.png'
import p5 from './components/main/pictures/p5.png'
import p6 from './components/main/pictures/p6.png'
import p7 from './components/main/pictures/p7.png'
import p8 from './components/main/pictures/p8.png'
import p9 from './components/main/pictures/p9.png'
import p10 from './components/main/pictures/p10.png'
import p11 from './components/main/pictures/p11.png'
import p12 from './components/main/pictures/p12.png'
import p13 from './components/main/pictures/p13.png'
import p14 from './components/main/pictures/p14.png'
import p15 from './components/main/pictures/p15.png'
import p16 from './components/main/pictures/p16.png'
import { BrowserRouter, createBrowserRouter, RouterProvider, } from 'react-router-dom';
import Automobiles from './components/automobiles/Automobiles';
import Newsletter from './components/newsletter/Newsletter';
import AutomobileGrid from './components/automobiles/AutomobileGrid';
import ProductDetail from './components/productDetails/ProductDetail';
import Cart from './components/cart/Cart';






  const router = createBrowserRouter(
    [
      {path:'/', element:<div>
      <Header/>
      <Header2/>
      <Main/>
      <Products
   heading1='Soft chairs' heading2='Sofa & chairs' heading3='kitchen dishes' heading4='Smart watches' heading5='Kitchen mixer' heading6='Blenders' heading7='Home appliance' heading8='Coffee maker' 
   rate1='10' rate2='20' rate3='30' rate4='40' rate5='50' rate6='60' rate7='70' rate8='80'
   img1={p1} img2={p2} img3={p3} img4={p4} img5={p5} img6={p6} img7={p7} img8={p8}
   bannerImg={sbanner1}
   bannerHeading='Home and outdoor'
/>

<Products
   heading1='Smart watches' heading2='Cameras' heading3='Headphones' heading4='Smart watches' heading5='Gaming set' heading6='Laptop & PC' heading7='Smart phones' heading8='Electric kattle' 
   rate1='80' rate2='70' rate3='60' rate4='50' rate5='40' rate6='30' rate7='20' rate8='10'
   img1={p9} img2={p10} img3={p11} img4={p12} img5={p13} img6={p14} img7={p15} img8={p16}
   bannerImg={sbanner2}
   bannerHeading='Consumer electronics and gadgets'
/>
<Hero/>
<Newsletter/>
      
      <Footer/></div>},



    {path:'/automobiles', element: <div>
      <Header/>
      <Header2/>
      <Automobiles/>
      <Newsletter/>
      <Footer/>
    </div>},

    {path:'/automobile/grid', element:<div>
      <Header/>
      <Header2/>
      <AutomobileGrid/>
      <Newsletter/>
      <Footer/></div>},

    {path:'/product-detail', element:<div>
      <Header/>
      <Header2/>
      <ProductDetail/>
      <Footer/></div>},

    {path:'/cart', element:<div>
      <Header/>
      <Cart/>
      <Footer/>
      </div>},




    ]
  )


function App() {


  return (
    <div>
      <RouterProvider router={router}/>

    </div>
  );
}

export default App;
