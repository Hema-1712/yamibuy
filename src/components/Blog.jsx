import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Blog() {
      useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // animation only once
        });
      }, []);
       const posts = [
    {
      id: 1,
      title: "Top 10 Asian Snacks You Must Try",
      excerpt:
        "From crispy seaweed to spicy ramen, explore our curated list of the most loved Asian snacks...",
      link: "#",
    },
    {
      id: 2,
      title: "Cooking with Authentic Spices",
      excerpt:
        "Learn how to elevate your dishes with traditional Asian spices and flavors that bring meals to life...",
      link: "#",
    },
    {
      id: 3,
      title: "Healthy Grocery Picks from Ethnic Stores",
      excerpt:
        "Discover wholesome, nutrient-rich grocery items available at ethnic markets...",
      link: "#",
    },
    {
id: 4,
title: "Easy 15-Minute Asian Noodle Bowls",
excerpt:
"Quick meals using ramen, udon, or rice noodles with fresh toppings you’ll love...",
link: "#",
},
{
id: 5,
title: "5 Authentic Korean Dishes You Can Make at Home",
excerpt:
"From bibimbap to kimchi stew, cook with ingredients you can find at our store...",
link: "#",
},
{
id: 6,
title: "The Art of Making Bubble Tea",
excerpt:
"Step-by-step guide to brewing your favorite boba drinks at home with our ingredients...",
link: "#",
},
{
id: 7,
title: "How to Shop Smart at Ethnic Grocery Stores",
excerpt:
"Tips to explore unique products, discover hidden gems, and shop confidently...",
link: "#",
},
{
id: 8,
title: "The Secret World of Asian Sauces",
excerpt:
"Soy, oyster, chili, and hoisin sauce—learn how to use them like a pro in your kitchen...",
link: "#",
},
{
id: 9,
title: "Festivals and Food: Celebrating Lunar New Year",
excerpt:
"A look at traditional foods and how to enjoy them at home with your family...",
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

 
    <section className="py-5 bg-light" id="blog">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Blog</h2>
          <p className="text-dark">
            Discover recipes, grocery tips, and stories from our ethnic food
            community.
          </p>
        </div>

        {/* Blog Cards */}
        <div className="row g-4">
          {posts.map((post) => (
            <div className="col-md-4" key={post.id}>
              <div className="card h-100 shadow-sm border-0">
              
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{post.title}</h5>
                  <p className="card-text text-dark">{post.excerpt}</p>
                  <a
                    href={post.link}
                    className="btn btn-dark mt-auto"
                  >
                    Read More
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  <section className="py-5 text-white" style={{ background: "#b5c2bcff" }}>
  <div className="container text-center">
    <div className="row">
      <div className="col-md-3">
        <h2 className="fw-bold">10+</h2>
        <p>Years in Business</p>
      </div>
      <div className="col-md-3">
        <h2 className="fw-bold">50K+</h2>
        <p>Happy Customers</p>
      </div>
      <div className="col-md-3">
        <h2 className="fw-bold">500+</h2>
        <p>Products Available</p>
      </div>
      <div className="col-md-3">
        <h2 className="fw-bold">100+</h2>
        <p>Partner Brands</p>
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
              
              export default Blog;
              