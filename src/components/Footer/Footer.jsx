import "./Footer.css";

import { Link } from "react-scroll";
import {
FaInstagram,
FaFacebook,
FaTwitter
} from "react-icons/fa";



function Footer(){


return(

<footer className="footer">



<div className="footer-content">



<div>

<h2>
🍽️ TasteVerse
</h2>


<p>
Delicious food delivered
with love and speed.
</p>


</div>





<div>

<h3>
Quick Links
</h3>


<p>
 <Link 
            to="home"
            smooth={true}
            duration={500}
          >
            Home
          </Link>
</p>

<p>
<Link 
            to="menu"
            smooth={true}
            duration={500}
          >
            Menu
          </Link>
</p>

<p>
<Link 
            to="offers"
            smooth={true}
            duration={500}
          >
            Offers
          </Link>
</p>

<p>
 <Link 
            to="contact"
            smooth={true}
            duration={500}
          >
            Contact
          </Link>
</p>


</div>






<div>


<h3>
Follow Us
</h3>



<div className="social">


<FaInstagram/>

<FaFacebook/>

<FaTwitter/>


</div>


</div>





</div>




<div className="copyright">

© 2026 TasteVerse. All Rights Reserved.


</div>



</footer>


)


}


export default Footer;