import React, { useEffect , useState} from 'react';

import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Track() {
      useEffect(() => {
        AOS.init({
          duration: 1000, // animation duration
          once: true,     // animation only once
        });
      }, []);
      const mockOrderData = {
    orderId: "BOOK123456",
    status: "Shipped",
    steps: ["Confirmed", "Packed", "Shipped", "Out for Delivery", "Delivered"],
    estimatedDelivery: "2025-08-12",
    items: [
      { title: "Atomic Habits", qty: 1 },
      { title: "The Alchemist", qty: 2 },
    ],
  };

  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);

  const handleTrack = () => {
    if (orderId === "BOOK123456") {
      setOrder(mockOrderData);
    } else {
      alert("Order not found!");
      setOrder(null);
    }
  };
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

             <div className="container my-5 track-container" style={{background: "linear-gradient(135deg, rgba(54, 131, 18, 1) 0%, #25ca83ff 100%)"
}} >
        <h2 className="mb-4"  data-aos="flip-right">📦 Track My Order</h2>
        <div className="mb-3" data-aos="fade-right">
          <input
            type="text"
            className="form-control"
            placeholder="Enter your Order ID"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
          />
        </div>
        <button className="btn btn-dark mb-4" onClick={handleTrack} data-aos="flip-right">Track Order</button>

        {order && (
          <div className="order-details border p-4 rounded shadow-sm">
            <h4>Order ID: {order.orderId}</h4>
            <p>Estimated Delivery: {order.estimatedDelivery}</p>

            <div className="steps d-flex justify-content-between my-4">
              {order.steps.map((step, index) => (
                <div
                  key={index}
                  className={`step text-center px-2 ${order.steps.indexOf(order.status) >= index ? "active" : ""}`}
                  style={{
                    borderBottom: '2px solid gray',
                    paddingBottom: '5px',
                    fontWeight: order.steps.indexOf(order.status) >= index ? 'bold' : 'normal',
                    color: order.steps.indexOf(order.status) >= index ? 'green' : 'gray'
                  }}
                >
                  {step}
                </div>
              ))}
            </div>

            <h5>Books in your order:</h5>
            <ul>
              {order.items.map((item, index) => (
                <li key={index}>
                  {item.title} — Qty: {item.qty}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

          
            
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
              
              export default Track;
              