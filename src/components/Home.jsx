import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import { FaWhatsapp, FaPhoneAlt } from "react-icons/fa";
import 'aos/dist/aos.css';
import aimage from '../assets/images/f.jpg';
import cimage1 from '../assets/images/c1.png';
import cimage2 from '../assets/images/c2.png';
import cimage3 from '../assets/images/c3.png';
import cimage4 from '../assets/images/c4.png';
import cimage5 from '../assets/images/c5.png';
import cimage6 from '../assets/images/c6.png';
import cimage7 from '../assets/images/c7.png';
import cimage8 from '../assets/images/c8.png';
import cimage9 from '../assets/images/c9.png';
import cimage10 from '../assets/images/c10.png';
import { FaStar, FaStarHalfAlt, FaRegStar } from "react-icons/fa";
import ownerImage from "../assets/images/cus3.jpg";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import heroImg from '../assets/images/h.jpg';
function Home() {
      useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // animation only once
        });
      }, []);
      const categories = [
    { name: "Fruits", img: cimage1,path:"/store" },
    { name: "Vegetables", img: cimage2 ,path:"/store" },
    { name: "Dairy", img: cimage3 ,path:"/store" },
    { name: "Batter & Fresh Rotis", img: cimage4  ,path:"/store"},
    { name: "Snacks", img: cimage5  ,path:"/store" },
    { name: "Pulses", img: cimage6  ,path:"/store" },
    { name: "Pantry", img: cimage7  ,path:"/store"},
    { name: "Meal Kits", img:cimage8 ,path:"/store" },
    { name: "Beverages", img: cimage9 ,path:"/store" },
    { name: "Pooja Supplies", img: cimage10 ,path:"/store" },
  ];
    const reviews = [
    {
      name: "Amit Sharma",
      review:
        "Fresh fruits and vegetables delivered on time. Quality is excellent!",
      rating: 5,
    },
    {
      name: "Priya Menon",
      review:
        "Loved the snacks section, very tasty and hygienically packed.",
      rating: 4.5,
    },
    {
      name: "Rahul Verma",
      review: "Easy ordering process, delivery is super quick. Highly recommended.",
      rating: 4,
    },
  ];

  // Function to render stars
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push(<FaStar key={i} className="text-warning" />);
      } else if (rating + 0.5 === i) {
        stars.push(<FaStarHalfAlt key={i} className="text-warning" />);
      } else {
        stars.push(<FaRegStar key={i} className="text-warning" />);
      }
    }
    return stars;
  };
  const faqs = [
    {
      question: "Do you provide home delivery?",
      answer:
        "Yes, we provide home delivery within selected areas. Delivery charges may apply based on location.",
    },
    {
      question: "Are all fruits and vegetables fresh?",
      answer:
        "Absolutely! We source directly from trusted farms and suppliers to ensure freshness every day.",
    },
    {
      question: "Can I return or exchange products?",
      answer:
        "Yes, returns are accepted within 24 hours of delivery for perishable items and 7 days for packaged items.",
    },
    {
      question: "Do you sell organic products?",
      answer:
        "Yes, we have a wide range of organic fruits, vegetables, pulses, and pantry essentials.",
    },
    {
      question: "What payment methods do you accept?",
      answer:
        "We accept UPI, credit/debit cards, net banking, and cash on delivery.",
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
<section 
      className="d-flex align-items-center justify-content-center text-center text-white"
      style={{
        backgroundImage: `url(${heroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        position: "relative"
      }}
    >
      {/* Overlay */}
      <div 
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          backgroundColor: "rgba(0,0,0,0.5)"
        }}
      ></div>

      {/* Content */}
      <div className="container position-relative">
            <h1 className="fw-bold display-4">Welcome to Yamibuy</h1>
          <p className="lead text-light">
            Your one-stop shop for authentic Asian groceries, snacks, and essentials.
          </p>   
          <Link to="/store" className='btn btn-success'>SHOP ALL PRODUCTS</Link> 
        </div>
    </section>
   
  

    <section className="py-5">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-4">
          <h2 className="fw-bold">Shop by Category</h2>
          <p className="text-dark">Browse our wide range of essentials</p>
        </div>

        {/* Category Grid */}
        <div className="row g-4 text-center">
          {categories.map((cat, index) => (
            <div className=" col-md-2" key={index}>
              <div className="d-flex flex-column align-items-center">
                <img
                  src={cat.img}
                  alt={cat.name}
                  className="rounded-circle mb-2"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                    border: "3px solid #eee",
                  }}
                />
                <h6 className="fw-semibold">{cat.name}</h6>
                  <Link to={cat.path} className="btn btn-success">SHOP NOW</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  

  <div className="container mt-5 mb-5">
    <div className="row">
      <div className="col-md-6">
<img src={aimage} alt="groceryimage" className='img-fluid' style={{borderRadius:'12px'}}/>
      </div>
      <div className="col-md-6">
        <h4 className='text-success'>
          Find Near By Store
        </h4>
        <h6>
          Discover the convenience of shopping at Yamibuy with our easy-to-use store locator.
        </h6>
          <Link to="/store" className='btn btn-success'>SHOP NOW</Link> 
      </div>
    </div>
  </div>


<section className="py-5 bg-light">
  <div className="container text-center">
    <h2 className="fw-bold mb-4">Why Choose Us?</h2>
    <div className="row">
      <div className="col-md-3 mb-4">
        <div className="card border-0 shadow-sm p-3 h-100">
          <h5 className="fw-bold">Fresh Products</h5>
          <p>We ensure freshness and quality in every product.</p>
        </div>
      </div>
      <div className="col-md-3 mb-4">
        <div className="card border-0 shadow-sm p-3 h-100">
          <h5 className="fw-bold">Trusted Brands</h5>
          <p>We partner only with genuine, high-quality brands.</p>
        </div>
      </div>
      <div className="col-md-3 mb-4">
        <div className="card border-0 shadow-sm p-3 h-100">
          <h5 className="fw-bold">Affordable Prices</h5>
          <p>We make quality groceries accessible to all families.</p>
        </div>
      </div>
      <div className="col-md-3 mb-4">
        <div className="card border-0 shadow-sm p-3 h-100">
          <h5 className="fw-bold">Home Delivery</h5>
          <p>Fast and reliable delivery right at your doorstep.</p>
        </div>
      </div>
    </div>
  </div>
</section>

    <section className="py-5 bg-light">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">What Our Customers Say</h2>
          <p className="text-dark">
            Real experiences from happy shoppers
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="row g-4">
          {reviews.map((rev, index) => (
            <div className="col-md-4" key={index}>
              <div className="card shadow-sm border-0 rounded-3 h-100">
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{rev.name}</h5>
                  <div className="mb-2">{renderStars(rev.rating)}</div>
                  <p className="text-dark">"{rev.review}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>




    <section className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          {/* Owner Image */}
          <div className="col-md-5 text-center mb-4 mb-md-0">
            <img
              src={ownerImage}
              alt="Founder"
              className="img-fluid rounded-circle shadow"
              style={{ maxWidth: "280px" }}
            />
          </div>

          {/* Owner Content */}
          <div className="col-md-7">
            <h2 className="fw-bold">Meet Our Founder</h2>
            <h5 className="text-muted">Mr. Arjun Mehta</h5>
            <p className="mt-3">
              With a vision to bring authentic ethnic groceries closer to every
              household, Arjun founded our store in 2015. His mission has always
              been to deliver fresh, high-quality products sourced from trusted
              farmers and brands around the world.
            </p>
            <p>
              Under his leadership, we have grown into a trusted name in ethnic
              grocery shopping, serving thousands of happy customers every month.
            </p>
            <blockquote className="blockquote">
              <p className="mb-0 fst-italic">
                “Food connects people, culture, and tradition. Our goal is to
                bring that connection to your home.”
              </p>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
 

    <section className="py-5">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Frequently Asked Questions</h2>
          <p className="text-muted">
            Find answers to the most common questions from our customers.
          </p>
        </div>

        {/* Accordion FAQ */}
        <div className="accordion" id="faqAccordion">
          {faqs.map((faq, index) => (
            <div className="accordion-item mb-3" key={index}>
              <h2 className="accordion-header" id={`heading${index}`}>
                <button
                  className="accordion-button collapsed fw-bold"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target={`#collapse${index}`}
                  aria-expanded="false"
                  aria-controls={`collapse${index}`}
                >
                  {faq.question}
                </button>
              </h2>
              <div
                id={`collapse${index}`}
                className="accordion-collapse collapse"
                aria-labelledby={`heading${index}`}
                data-bs-parent="#faqAccordion"
              >
                <div className="accordion-body">{faq.answer}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  

<section className="bg-success text-white py-4 text-center">
        <div className="container">
          <h3 className="fw-bold">Need Help?</h3>
          <p>We’re just a call or WhatsApp away.</p>
          <div className="d-flex justify-content-center gap-3 mt-3">
            <a
              href="https://wa.me/1234567890"
              className="btn btn-light d-flex align-items-center"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaWhatsapp className="me-2 text-success" /> WhatsApp Us
            </a>
            <a href="tel:+1234567890" className="btn btn-light d-flex align-items-center">
              <FaPhoneAlt className="me-2 text-primary" /> Call Us
            </a>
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
              
              export default Home;
              