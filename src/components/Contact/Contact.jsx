import "./Contact.css";

import {
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock
} from "react-icons/fa";


function Contact(){


return(

<section 
className="contact-section"
id="contact"
>


<div className="contact-title">

<p>
Contact Us
</p>

<h2>
We Love To Hear From You ❤️
</h2>

</div>




<div className="contact-container">



<div className="contact-card">


<FaMapMarkerAlt />

<h3>
Address
</h3>

<p>
Coimbatore, Tamil Nadu
</p>


</div>






<div className="contact-card">


<FaPhone />

<h3>
Phone
</h3>

<p>
+91 98765 43210
</p>


</div>







<div className="contact-card">


<FaEnvelope />

<h3>
Email
</h3>

<p>
tasteverse@gmail.com
</p>


</div>







<div className="contact-card">


<FaClock />

<h3>
Opening Hours
</h3>

<p>
10:00 AM - 11:00 PM
</p>


</div>




</div>





</section>


)


}


export default Contact;