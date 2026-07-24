import "./Navbar.css";

import { FaShoppingCart, FaSearch } from "react-icons/fa";
import { Link } from "react-scroll";


function Navbar({
  cart,
  openCart,
  search,
  setSearch
}) {


  return (

    <nav className="navbar">


      <div className="logo">

        🍽️ Taste<span>Verse</span>

      </div>

      <ul className="nav-links">


        <li>
          <Link 
            to="home"
            smooth={true}
            duration={500}
          >
            Home
          </Link>
        </li>



        <li>
          <Link 
            to="menu"
            smooth={true}
            duration={500}
          >
            Menu
          </Link>
        </li>




        <li>
          <Link 
            to="offers"
            smooth={true}
            duration={500}
          >
            Offers
          </Link>
        </li>




        <li>
          <Link 
            to="contact"
            smooth={true}
            duration={500}
          >
            Contact
          </Link>
        </li>


      </ul>

      <div className="nav-actions">



        <div className="search-box">


          <FaSearch />


          <input

            type="text"

            placeholder="Search food..."

            value={search}

            onChange={(e)=>
              setSearch(e.target.value)
            }

          />


        </div>






        <div
          className="cart"
          onClick={openCart}
        >


          <FaShoppingCart />


          <span>
            {cart.length}
          </span>


        </div>



      </div>




    </nav>


  )

}


export default Navbar;