import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import image1 from '../assets/images/o.avif';
import image2 from '../assets/images/o1.avif';
import image3 from '../assets/images/o2.avif';
import image4 from '../assets/images/o3.avif';
import image5 from '../assets/images/o4.avif';
import image6 from '../assets/images/o5.avif';

import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Offer() {
      useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // animation only once
        });
      }, []);
       const offers = [
    {
      id: 1,
      title: "Buy 1 Get 1 Free on Instant Noodles",
      desc: "Valid till Sunday – mix and match your favorite ramen packs.",
      img: image2,
      badge: "BOGO",
      link: "#",
    },
    {
      id: 2,
      title: "Flat 20% Off on All Snacks",
      desc: "From chips to candies, enjoy discounts on your favorite Asian treats.",
      img: image3,
      badge: "20% OFF",
      link: "#",
    },
    {
      id: 3,
      title: "Free Delivery on Orders Above $50",
      desc: "Shop more, save more – doorstep delivery with no extra charge.",
      img: image4,
      badge: "Free Delivery",
      link: "#",
    },
    {
      id: 4,
      title: "Tea Lovers’ Bundle – Save 25%",
      desc: "Matcha, oolong, and herbal teas combined in one special pack.",
      img: image5,
      badge: "Bundle Deal",
      link: "#",
    },
    {
      id: 5,
      title: "Festival Special Hampers",
      desc: "Curated gift boxes for Lunar New Year, Diwali, and more.",
      img: image6,
      badge: "Limited",
      link: "#",
    },
  ];
        return (
            <>
              {/* Navbar */}
              <nav className="navbar navbar-expand-lg px-3 justify-content-start" style={{ backgroundColor: 'green' }} data-aos="flip-right">
                <div className="container-fluid">
                  <Link className="navbar-brand text-white" to="/">YAMIBUY</Link>
                  <Link to="/">
                                          <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                          </Link>
                  <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                    <span className="navbar-toggler-icon"></span>
                  </button>
        
                  <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                    <ul className="navbar-nav">
                      <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                      <li className="nav-item mx-2"><Link to="/store" className="nav-link text-white">STORE HUB</Link></li>
      
                       <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                      <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
                       <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>
      
                      <li className="nav-item mx-2"><Link to="/offer" className="nav-link text-white">OFFERS</Link></li>
                       <li className="nav-item mx-2"><Link to="/track" className="nav-link text-white">TRACK BY ORDER</Link></li>
      
                      <li className="nav-item mx-2"><Link to="/signin" className="nav-link text-white">REGISTER / LOGIN</Link></li>
        
                    </ul>
                      
                  </div>
                
                </div>
                 
            </nav>

 <div className="container">
              <img src={image1} alt="groceryimage" className='img-fluid mb-5 mt-5' style={{borderRadius:'12px'}}/>
            </div>
    <section className="py-5" id="offers">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Special Offers</h2>
          <p className="text-dark">
            Grab amazing deals, discounts, and festive bundles available for a limited time.
          </p>
        </div>

        {/* Offer Cards */}
        <div className="row g-4">
          {offers.map((offer) => (
            <div className="col-md-4" key={offer.id}>
              <div className="card h-100 shadow-sm border-0 position-relative">
                {/* Badge */}
                <span
                  className="badge bg-danger position-absolute"
                  style={{ top: "10px", left: "10px" }}
                >
                  {offer.badge}
                </span>

                {/* Image */}
                <img src={offer.img} className="card-img-top" alt={offer.title} />

                {/* Card Body */}
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{offer.title}</h5>
                  <p className="card-text text-dark">{offer.desc}</p>
                  <a
                    href={offer.link}
                    className="btn btn-dark mt-auto"
                  >
                    Shop Now
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
            
                {/* Footer */}
                    <footer>
                      <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="flip-right">
                        <div className="footer-links">
                          <h3>YAMIBUY</h3>
                          <ul>
                            <li><Link to="/">Home</Link></li>
                            <li><Link to="/store">Shop</Link></li>
                            <li><Link to="/about">About us</Link></li>
                            <li><Link to="/contact">Get In Touch</Link></li>
                           <li><Link to="/offer">Offers</Link></li>
            
                          </ul>
                        </div>
                           
              
                        <div className="footer-links">
                          <h3>SUPPORT</h3>
                          <ul>
                            <li><a href="#">Blog</a></li>
                            <li><a href="#">Terms</a></li>
                            <li><a href="#">Help and Support</a></li>
                            <li><a href="#">Privacy Policy</a></li>
                              <li><a href="#">No Refund Policy</a></li>
            
                          </ul>
                        </div>
              
                        <div className="footer-links">
                          <h3>DEVELOPERS</h3>
                          <ul>
                            <li><a href="#">Support</a></li>
                            <li><a href="#">Press</a></li>
                            <li><a href="#">Legal</a></li>
                            <li><a href="#">FAQs</a></li>
                                            <li><a href="#">Terms And Conditions</a></li>
            
                          </ul>
                        </div>
              
                        <div className="footer-links">
                          <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
                          <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
                          <form className="d-flex flex-column flex-sm-row gap-2">
                            <input type="email" className="form-control" placeholder="Enter your email" required />
                            <button className="btn btn-danger">Subscribe</button>
                          </form>
                        </div>
                      </div>
                     <div className="footer-bottom"data-aos="flip-right">
                                   <div className="icons"data-aos="flip-right">
                                    <i className="bi bi-facebook"></i>
                                    <i className="bi bi-linkedin"></i>
                                    <i className="bi bi-pinterest"></i>
                                    <i className="bi bi-whatsapp"></i>
                                    <i className="bi bi-instagram"></i>
                                  </div>
                                     <p>YAMIBUY &copy; 2025 All rights reserved.</p>
                                     </div>
                    </footer>
                  </>
                );
              }
              
              export default Offer;
              