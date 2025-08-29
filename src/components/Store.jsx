import React, { useEffect, useState } from "react";
import "../assets/style/style.css";
import icon from "../assets/images/logo.png";
import { Link } from "react-router-dom";
import AOS from "aos";
import "aos/dist/aos.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";

// ✅ imports (your existing images)
import vimg1 from "../assets/images/v1.jpg";
import vimg2 from "../assets/images/v2.jpg";
import vimg3 from "../assets/images/v3.jpg";
import vimg4 from "../assets/images/v4.jpg";
import vimg5 from "../assets/images/v5.jpg";
import vimg6 from "../assets/images/v6.jpg";
import vimg7 from "../assets/images/v7.jpg";
import fimage1 from "../assets/images/f1.jpg";
import fimage2 from "../assets/images/f2.jpg";
import fimage3 from "../assets/images/f3.jpg";
import fimage4 from "../assets/images/f4.jpg";
import fimage5 from "../assets/images/f5.jpg";
import fimage6 from "../assets/images/f6.jpg";
import fimage7 from "../assets/images/f7.jpg";
import fimage8 from "../assets/images/f8.jpg";
import pimage1 from "../assets/images/p1.jpg";
import pimage2 from "../assets/images/p2.jpg";
import pimage3 from "../assets/images/p3.jpg";
import pimage4 from "../assets/images/p4.jpg";
import pimage5 from "../assets/images/p5.jpg";
import pimage6 from "../assets/images/p6.jpg";
import pimage7 from "../assets/images/p7.jpg";
import pimage8 from "../assets/images/p8.jpg";
import pimage9 from "../assets/images/p9.jpg";
import pimage10 from "../assets/images/p10.jpg";
import pimage11 from "../assets/images/p11.jpg";
import pimage12 from "../assets/images/p12.jpg";
import pimage13 from "../assets/images/p13.jpg";
import pimage14 from "../assets/images/p14.jpg";
import pimage15 from "../assets/images/p15.jpg";
import pimage16 from "../assets/images/p16.jpg";
import pimage17 from "../assets/images/p17.jpg";
import pimage18 from "../assets/images/p18.jpg";
import pimage19 from "../assets/images/p19.jpg";
import pimage20 from "../assets/images/p20.jpg";
import pimage21 from "../assets/images/p21.jpg";
import pimage22 from "../assets/images/p22.jpg";
import pimage23 from "../assets/images/p23.jpg";
import pimage24 from "../assets/images/p24.jpg";

// ✅ Reusable Product Card
function ProductCard({ item, addToCart }) {
  return (
    <div className="col-md-3 mb-5">
      <div className="card h-100 shadow-sm">
        <img
          src={item.img}
          alt={item.name}
          className="img-fluid"
          style={{ height: "200px", objectFit: "cover" }}
        />
        <div className="card-body text-center">
          <h5 className="card-title">{item.name}</h5>
          <p className="card-text fw-bold text-success">{item.price}</p>
          <button
            className="btn btn-primary btn-sm"
            onClick={() => addToCart(item)}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

function Store() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  const addToCart = (item) => {
    setCart([...cart, item]);
  };

  const stats = [
    { label: "Products", value: "12k+" },
    { label: "Partner Brands", value: "450+" },
    { label: "Happy Customers", value: "1.2M+" },
    { label: "Countries Sourced", value: "28" },
  ];

  const fruits = [
    { id: 1, name: "Bananas", price: "$3.99 / kg", img: fimage1 },
    { id: 2, name: "Lime", price: "$1.20 / kg", img: fimage2 },
    { id: 3, name: "Lemon", price: "$4.50 / kg", img: fimage3 },
    { id: 4, name: "Papaya", price: "$4.50 / kg", img: fimage4 },
    { id: 5, name: "Pomegranates", price: "$4.50 / kg", img: fimage5 },
    { id: 6, name: "Mangoes", price: "$4.50 / kg", img: fimage6 },
    { id: 7, name: "Guava", price: "$4.50 / kg", img: fimage7 },
    { id: 8, name: "Jackfruit", price: "$4.50 / kg", img: fimage8 },
  ];

  const vegetables = [
    { id: 1, name: "Bitter Gourd", price: "$2.00 / kg", img: vimg1 },
    { id: 2, name: "Cabbage", price: "$1.80 / kg", img: vimg2 },
    { id: 3, name: "Beetroot", price: "$2.50 / kg", img: vimg3 },
    { id: 4, name: "Radish", price: "$2.50 / kg", img: vimg4 },
    { id: 5, name: "Cauliflower", price: "$2.50 / kg", img: vimg5 },
    { id: 6, name: "Carrot", price: "$2.50 / kg", img: vimg6 },
    { id: 7, name: "Brinjal", price: "$2.50 / bunch", img: vimg7 },
  ];

  const products = [
    { id: 1, name: "Toor Dal", price: "$2.00 / kg", img: pimage1 },
    { id: 2, name: "Moong Dal", price: "$1.80 / kg", img: pimage2 },
    { id: 3, name: "Chana Dal", price: "$2.50 / kg", img: pimage3 },
    { id: 4, name: "Kabuli Chana", price: "$2.50 / kg", img: pimage4 },
    { id: 5, name: "Moong Dal (Split)", price: "$3.50 / kg", img: pimage5 },
    { id: 6, name: "Dosa Batter", price: "$2.50 / kg", img: pimage6 },
    { id: 7, name: "Idly Batter", price: "$3.50 / kg", img: pimage7 },
    { id: 8, name: "Amul Butter", price: "$1.50 / 100g", img: pimage8 },
    { id: 9, name: "Paneer", price: "$3.50 / 200g", img: pimage9 },
    { id: 10, name: "Curd", price: "$2.50 / Litre", img: pimage10 },
    { id: 11, name: "Plain Yogurt", price: "$1.50 / 200g", img: pimage11 },
    { id: 12, name: "Parle-G", price: "$1.50 / Packet", img: pimage12 },
    { id: 13, name: "Marie Gold", price: "$2.50 / Packet", img: pimage13 },
    { id: 14, name: "Krack Jack", price: "$1.50 / Packet", img: pimage14 },
    { id: 15, name: "Muruku", price: "$1.50 / 200g", img: pimage15 },
    { id: 16, name: "Britania Digestive", price: "$2.50 / Packet", img: pimage16 },
    { id: 17, name: "Rusk", price: "$1.50 / Packet", img: pimage17 },
    { id: 18, name: "Gulab Jamun", price: "$3.50 / Box", img: pimage19 },
    { id: 19, name: "Udhyam Coffee Powder", price: "$4.50 / 200g", img: pimage20 },
    { id: 20, name: "Biryani", price: "$3.50 / Box", img: pimage18 },
    { id: 21, name: "Manna Health Mix", price: "$2.50 / Packet", img: pimage21 },
    { id: 22, name: "Tea Powder", price: "$3.50 / 200g", img: pimage22 },
    { id: 23, name: "Manjal & Kumkumam", price: "$0.50 / Box", img: pimage23 },
    { id: 24, name: "Vinayagar Statue", price: "$4.50 / Piece", img: pimage24 },
  ];

  return (
    <>
      {/* Navbar */}
      <nav
        className="navbar navbar-expand-lg px-3 justify-content-start"
        style={{ backgroundColor: "green" }}
        data-aos="flip-right"
      >
        <div className="container-fluid">
          <Link className="navbar-brand text-white" to="/">
            YAMIBUY
          </Link>
          <Link to="/">
            <img
              src={icon}
              alt="yamibuy logo"
              className="img-fluid"
              style={{ width: "50px", height: "50px", borderRadius: "10px" }}
            />
          </Link>
          <button
            className="navbar-toggler bg-white"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-2">
                <Link to="/" className="nav-link text-white">
                  HOME
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/store" className="nav-link text-white">
                  STORE HUB
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/about" className="nav-link text-white">
                  ABOUT US
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/contact" className="nav-link text-white">
                  GET IN TOUCH
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/blog" className="nav-link text-white">
                  BLOG
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/offer" className="nav-link text-white">
                  OFFERS
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/track" className="nav-link text-white">
                  TRACK ORDER
                </Link>
              </li>
              <li className="nav-item mx-2">
                <Link to="/signin" className="nav-link text-white">
                  REGISTER / LOGIN
                </Link>
              </li>
              {/* Cart Badge */}
              <li className="nav-item mx-2">
                <span className="badge bg-warning text-dark">
                  Cart: {cart.length}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Products Section */}
      <section className="py-5">
        <div className="container">
          <h2 className="fw-bold text-center mb-5">OUR PRODUCTS</h2>

          <h3 className="fw-bold mb-4 text-success">🍎 Fruits</h3>
          <div className="row mb-5">
            {fruits.map((fruit) => (
              <ProductCard key={fruit.id} item={fruit} addToCart={addToCart} />
            ))}
          </div>

          <h3 className="fw-bold mb-4 text-success">🥦 Vegetables</h3>
          <div className="row mb-5">
            {vegetables.map((veg) => (
              <ProductCard key={veg.id} item={veg} addToCart={addToCart} />
            ))}
          </div>

          <h3 className="fw-bold mb-4 text-success">🛒 Other Products</h3>
          <div className="row mb-5">
            {products.map((pro) => (
              <ProductCard key={pro.id} item={pro} addToCart={addToCart} />
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <div className="row g-4 mb-5 text-center">
        {stats.map((s, i) => (
          <div className="col-6 col-lg-3" key={i}>
            <div className="card border-0 shadow-sm h-100">
              <div className="card-body">
                <h3 className="fw-bold">{s.value}</h3>
                <p className="text-dark mb-0">{s.label}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer */}
      <footer>
        <div className="footer-content p-4 d-flex justify-content-around flex-wrap">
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
              <li><a href="#">Help & Support</a></li>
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
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="mb-3">Subscribe to Newsletter</h4>
            <p className="mb-3">Enter your email and get 10% off your next order.</p>
            <form className="d-flex flex-column flex-sm-row gap-2">
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                required
              />
              <button className="btn btn-danger">Subscribe</button>
            </form>
          </div>
        </div>

        <div className="footer-bottom text-center py-3">
          <div className="icons mb-2">
            <i className="bi bi-facebook mx-2"></i>
            <i className="bi bi-linkedin mx-2"></i>
            <i className="bi bi-pinterest mx-2"></i>
            <i className="bi bi-whatsapp mx-2"></i>
            <i className="bi bi-instagram mx-2"></i>
          </div>
          <p>YAMIBUY &copy; 2025 All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Store;
