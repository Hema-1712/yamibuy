import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage from '../assets/images/c.avif';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaWhatsapp } from "react-icons/fa";

function Contact() {
      useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // animation only once
        });
      }, []);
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

    <section className="bg-light py-5" id="contact">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Contact Us</h2>
          <p className="text-dark">
            Have questions or need assistance? We’d love to hear from you.
          </p>
        </div>

        <div className="row g-4">
          {/* Contact Info */}
          <div className="col-lg-4">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h5 className="fw-bold mb-3">Get in Touch</h5>
                <p className="d-flex align-items-center mb-3">
                  <FaMapMarkerAlt className="me-2 text-danger" /> 
                  123 Global Street, Bommasandra, Bangalore.
                </p>
                <p className="d-flex align-items-center mb-3">
                  <FaPhoneAlt className="me-2 text-success" /> 
                  +1 (800) 123-4567
                </p>
                <p className="d-flex align-items-center mb-3">
                  <FaEnvelope className="me-2 text-primary" /> 
                  support@yamibuy.com
                </p>

                {/* Action Buttons */}
                <div className="d-flex flex-wrap gap-2 mt-4">
                  <a
                    href="tel:+18001234567"
                    className="btn btn-success d-flex align-items-center"
                  >
                    <FaPhoneAlt className="me-2" /> Call Us
                  </a>
                  <a
                    href="https://wa.me/18001234567"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-success d-flex align-items-center"
                  >
                    <FaWhatsapp className="me-2" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="col-lg-8">
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h5 className="fw-bold mb-3">Send Us a Message</h5>
                <form>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Your Name"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Your Email"
                        required
                      />
                    </div>
                    <div className="col-12">
                      <input
                        type="text"
                        className="form-control"
                        placeholder="Subject"
                      />
                    </div>
                    <div className="col-12">
                      <textarea
                        className="form-control"
                        rows="5"
                        placeholder="Your Message"
                        required
                      ></textarea>
                    </div>
                    <div className="col-12 text-end">
                      <button type="submit" className="btn btn-primary px-4">
                        Send Message
                      </button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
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
              
              export default Contact;
              