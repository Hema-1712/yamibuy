import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage from '../assets/images/a.avif';
import { FaGlobeAsia, FaLeaf, FaHandshake, FaShippingFast, FaShoppingBasket, FaStar, FaBoxOpen, FaUsers } from "react-icons/fa";

function About() {
      useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // animation only once
        });
      }, []);
    

  const values = [
    {
      icon: <FaLeaf className="text-success fs-4" />,
      title: "Quality First",
      desc: "We curate reputable brands and test for freshness and authenticity.",
    },
    {
      icon: <FaGlobeAsia className="text-primary fs-4" />,
      title: "Global by Design",
      desc: "From Asia to the Mediterranean, explore regional staples and rare finds.",
    },
    {
      icon: <FaHandshake className="text-warning fs-4" />,
      title: "Community",
      desc: "We support local cultural events and small importers and artisans.",
    },
    {
      icon: <FaShippingFast className="text-danger fs-4" />,
      title: "Fast Delivery",
      desc: "Nationwide shipping with careful packaging for fragile items.",
    },
  ];

  const timeline = [
    { year: "2018", title: "Humble Beginnings", text: "Started as a neighborhood shop with a handful of regional staples." },
    { year: "2020", title: "Going Online", text: "Launched our e‑commerce store to reach customers nationwide." },
    { year: "2023", title: "Cold-Chain Expansion", text: "Scaled refrigerated logistics for frozen dim sum, dairy, and specialty meats." },
    { year: "2025", title: "Community Programs", text: "Introduced festival boxes and recipe workshops with guest chefs." },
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
              <img src={aimage} alt="groceryimage" className='img-fluid mb-5 mt-5' style={{borderRadius:'12px'}}/>
            </div>



  
    <section className="bg-light py-5">
      <div className="container">
        {/* Hero */}
        <div className="text-center mb-5">
          <h1 className="fw-bold">About Us <span className="text-primary">YAMIBUY</span></h1>
          <p className="text-dark mt-3">
          At yamibuy, we believe food is more than just nourishment—it’s a bridge to culture, family, and memories. Founded with the mission to bring authentic global flavors closer to home, we specialize in offering carefully selected groceries from across Asia, the Middle East, Europe, Africa, and beyond.
            Food is a bridge to culture, family, and memories. We make authentic global groceries accessible—so every home can savor the taste of tradition while discovering new favorites.
          </p>
        </div>

        {/* Highlights */}
        <div className="row g-4 mb-5">
          {values.map((v, i) => (
            <div className="col-12 col-md-6 col-lg-3" key={i}>
              <div className="card h-100 border-0 shadow-sm">
                <div className="card-body text-center">
                  <div className="mb-3">{v.icon}</div>
                  <h5 className="fw-bold">{v.title}</h5>
                  <p className="text-dark">{v.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Mission & What we offer */}
        <div className="row g-4 mb-5">
          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h4 className="fw-bold mb-3"><FaShoppingBasket className="me-2 text-success" /> What We Offer</h4>
                <ul className="list-unstyled">
                  <li className="mb-2"><FaStar className="me-2 text-warning" /> Fresh spices, teas, snacks, condiments, and pantry staples.</li>
                  <li className="mb-2"><FaStar className="me-2 text-warning" /> Festival essentials and curated gift boxes for cultural celebrations.</li>
                  <li className="mb-2"><FaStar className="me-2 text-warning" /> Refrigerated & frozen logistics for delicate items.</li>
                  <li className="mb-2"><FaStar className="me-2 text-warning" /> Seamless online shopping and fast delivery to your door.</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="col-lg-6">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h4 className="fw-bold mb-3"><FaGlobeAsia className="me-2 text-primary" /> Our Mission</h4>
                <p className="text-dark">
                  To celebrate cultural heritage through food and make authentic global groceries accessible, affordable, and enjoyable. We partner with trusted suppliers and small artisans to bring you the flavors you miss—and the ones you haven’t discovered yet.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Journey / Timeline */}
        <div className="mb-5">
          <h4 className="fw-bold mb-4"><FaBoxOpen className="me-2 text-danger" /> Our Journey</h4>
          <div className="timeline">
            {timeline.map((e, i) => (
              <div key={i} className="mb-4">
                <h6 className="text-dark fw-bold">{e.year}</h6>
                <h5>{e.title}</h5>
                <p className="text-dark">{e.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Stats */}
      
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="p-5 bg-primary text-white rounded shadow">
            <h3 className="fw-bold">Taste the world, one aisle at a time.</h3>
            <p className="mb-4">Join our community for recipes, festival boxes, and member‑only deals.</p>
            <a href="#shop" className="btn btn-light me-2 fw-semibold">Shop Now</a>
            <a href="#newsletter" className="btn btn-outline-light fw-semibold">Join Newsletter</a>
          </div>
          <p className="mt-3 text-dark"><FaUsers className="me-1" /> Need a brand‑matched version? Edit colors, stats, and text in the component props.</p>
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
              
              export default About;
              