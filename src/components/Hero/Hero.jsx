import "./Hero.css";
import { Link } from "react-scroll";
import { useNavigate } from "react-router-dom";

function Hero({ cart }) {

  const navigate = useNavigate();

  const handleOrderNow = () => {

    if (cart.length > 0) {

      navigate("/checkout");

    } else {

      const menuSection = document.getElementById("menu");

      if (menuSection) {

        menuSection.scrollIntoView({

          behavior: "smooth"

        });

      }

      alert("🛒 Please add some food items to your cart first.");

    }

  };

  return (

    <section
      className="hero"
      id="home"
    >

      {/* Left Side */}

      <div className="hero-left">

        <span className="badge">

          🔥 More Than Food

        </span>

        <h1>

          Delicious Food

          <br />

          Delivered To Your Door

        </h1>

        <p>

          Enjoy fresh and tasty meals prepared by professional chefs.
          Order your favourite food anytime, anywhere and get it
          delivered hot & fresh in just minutes.

        </p>

        <div className="hero-buttons">

          <button className="primary-btn">

            <Link
              to="menu"
              smooth={true}
              duration={600}
              offset={-70}
            >

              Explore Menu 🍽️

            </Link>

          </button>

          <button

            className="secondary-btn"

            onClick={handleOrderNow}

          >

            Order Now 🛒

          </button>

        </div>

        <div className="stats">

          <div>

            <h3>

              4.9 ⭐

            </h3>

            <p>

              Rating

            </p>

          </div>

          <div>

            <h3>

              20 min 🚴

            </h3>

            <p>

              Delivery

            </p>

          </div>

          <div>

            <h3>

              500+

            </h3>

            <p>

              Foods

            </p>

          </div>

        </div>

      </div>

      {/* Right Side */}

      <div className="hero-right">

        <div className="circle-bg"></div>

        <div className="particle p1">

          🍟

        </div>

        <div className="particle p2">

          🍕

        </div>

        <div className="particle p3">

          🥤

        </div>

        <img

          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=80"

          alt="Burger"

          className="hero-food"

        />

        <div className="food-shadow"></div>

        <div className="rating-card">

          ⭐ 4.9

          <br />

          <small>

            Customer Rating

          </small>

        </div>

        <div className="delivery-card">

          🚴

          <br />

          Fast Delivery

        </div>

      </div>

    </section>

  );

}

export default Hero;