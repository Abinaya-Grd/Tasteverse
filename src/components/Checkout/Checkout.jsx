import "./Checkout.css";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import jsPDF from "jspdf";

function Checkout({ cart, clearCart }) {

  const navigate = useNavigate();

  // Customer Details
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");

  // Payment
  const [payment, setPayment] = useState("Cash on Delivery");

  // Coupon
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const [couponMessage, setCouponMessage] = useState("");

  // Order
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  // Load claimed coupon
  useEffect(() => {

    const savedCoupon = JSON.parse(
      localStorage.getItem("claimedCoupon")
    );

    if (
      savedCoupon &&
      savedCoupon.claimed &&
      !savedCoupon.used
    ) {
      setCoupon(savedCoupon.code);
    }

  }, []);

  // Price
  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const gst = Math.round(subtotal * 0.05);

  const deliveryCharge =
    coupon === "FREEDEL"
      ? 0
      : subtotal > 500
      ? 0
      : 50;

  const grandTotal =
    subtotal +
    gst +
    deliveryCharge -
    discount;

  // Apply Coupon
  const applyCoupon = () => {

    const savedCoupon = JSON.parse(
      localStorage.getItem("claimedCoupon")
    );

    if (!savedCoupon) {

      setCouponMessage("❌ Please claim an offer first.");
      setDiscount(0);
      return;

    }

    if (savedCoupon.used) {

      setCouponMessage("❌ Coupon already used.");
      setDiscount(0);
      return;

    }

    if (
      savedCoupon.code.toUpperCase() !==
      coupon.toUpperCase()
    ) {

      setCouponMessage("❌ Invalid Coupon");
      setDiscount(0);
      return;

    }

    let discountAmount = 0;

    switch (coupon.toUpperCase()) {

      case "FLAT20":

        if (subtotal >= 499) {

          discountAmount = Math.round(subtotal * 0.20);

          setCouponMessage("✅ 20% OFF Applied");

        } else {

          setCouponMessage("Minimum ₹499 required");

        }

        break;

      case "WELCOME100":

        if (subtotal >= 499) {

          discountAmount = 100;

          setCouponMessage("✅ ₹100 OFF Applied");

        } else {

          setCouponMessage("Minimum ₹499 required");

        }

        break;

      case "FREEDEL":

        discountAmount = 0;

        setCouponMessage("✅ Free Delivery Applied");

        break;

      case "BURGER50":

        const burgerFound = cart.some(item =>
          item.name.toLowerCase().includes("burger")
        );

        if (burgerFound) {

          discountAmount = 50;

          setCouponMessage("✅ Burger Offer Applied");

        } else {

          setCouponMessage("❌ Burger not found");

        }

        break;

      default:

        setCouponMessage("❌ Invalid Coupon");

    }

    setDiscount(discountAmount);

  };

  // Place Order
  const placeOrder = () => {

    if (!name || !phone || !address) {

      alert("Please fill all details.");

      return;

    }

    if (cart.length === 0) {

      alert("Cart is empty.");

      return;

    }

    const id =
      "TV" +
      Math.floor(Math.random() * 1000000);

    setOrderId(id);

    const order = {

      orderId: id,

      customer: name,

      phone,

      address,

      payment,

      coupon,

      discount,

      subtotal,

      gst,

      deliveryCharge,

      total: grandTotal,

      date: new Date().toLocaleString(),

      status: "Preparing 🍳",

      items: cart

    };

    const orders = JSON.parse(
      localStorage.getItem("orders")
    ) || [];

    orders.unshift(order);

    localStorage.setItem(
      "orders",
      JSON.stringify(orders)
    );

    // Mark coupon as used
    const savedCoupon = JSON.parse(
      localStorage.getItem("claimedCoupon")
    );

    if (savedCoupon) {

      savedCoupon.used = true;

      localStorage.setItem(
        "claimedCoupon",
        JSON.stringify(savedCoupon)
      );

    }

    setOrderPlaced(true);

  };  // Download Invoice

  const downloadInvoice = () => {

    const doc = new jsPDF();

    doc.setFontSize(22);

    doc.text(
      "TasteVerse Invoice",
      20,
      20
    );


    doc.setFontSize(12);


    doc.text(
      `Order ID : ${orderId}`,
      20,
      40
    );


    doc.text(
      `Customer : ${name}`,
      20,
      50
    );


    doc.text(
      `Phone : ${phone}`,
      20,
      60
    );


    doc.text(
      `Payment : ${payment}`,
      20,
      70
    );


    doc.text(
      `Coupon : ${coupon || "None"}`,
      20,
      80
    );


    let y = 100;


    cart.forEach(item => {

      doc.text(

        `${item.name} x ${item.quantity} - ₹${item.price * item.quantity}`,

        20,

        y

      );

      y += 10;

    });


    y += 10;


    doc.text(
      `Subtotal : ₹${subtotal}`,
      20,
      y
    );


    y += 10;


    doc.text(
      `GST : ₹${gst}`,
      20,
      y
    );


    y += 10;


    doc.text(
      `Delivery : ₹${deliveryCharge}`,
      20,
      y
    );


    y += 10;


    doc.text(
      `Discount : ₹${discount}`,
      20,
      y
    );


    y += 10;


    doc.setFontSize(16);


    doc.text(
      `Grand Total : ₹${grandTotal}`,
      20,
      y
    );


    y += 20;


    doc.setFontSize(13);


    doc.text(
      "Thank you for ordering with TasteVerse ❤️",
      20,
      y
    );


    doc.save(
      `TasteVerse-${orderId}.pdf`
    );

  };



  // ==========================
  // SUCCESS PAGE
  // ==========================

  if(orderPlaced){

    return (

      <section className="success-page">

        <div className="success-card">


          <div className="success-icon">

            🎉

          </div>


          <h1>

            Order Placed Successfully!

          </h1>


          <p>

            Your delicious food is being prepared 🍽️

          </p>



          <div className="bill">


            <h2>

              🧾 Invoice Summary

            </h2>


            <hr />


            <p>

              <b>Order ID :</b> {orderId}

            </p>


            <p>

              <b>Customer :</b> {name}

            </p>


            <p>

              <b>Phone :</b> {phone}

            </p>


            <p>

              <b>Payment :</b> {payment}

            </p>


            <p>

              <b>Coupon :</b> {coupon || "None"}

            </p>


            <hr />


            {

              cart.map(item => (

                <div

                  className="bill-item"

                  key={item.id}

                >

                  <span>

                    {item.name} × {item.quantity}

                  </span>


                  <span>

                    ₹{item.price * item.quantity}

                  </span>


                </div>

              ))

            }


            <hr />


            <div className="bill-item">

              <span>
                Subtotal
              </span>

              <span>
                ₹{subtotal}
              </span>

            </div>


            <div className="bill-item">

              <span>
                GST
              </span>

              <span>
                ₹{gst}
              </span>

            </div>


            <div className="bill-item">

              <span>
                Delivery
              </span>

              <span>
                ₹{deliveryCharge}
              </span>

            </div>


            <div className="bill-item">

              <span>
                Discount
              </span>

              <span>
                -₹{discount}
              </span>

            </div>


            <hr />


            <h2>

              Grand Total ₹{grandTotal}

            </h2>


          </div>



          <div className="success-buttons">


            <button

              onClick={downloadInvoice}

            >

              📄 Download Invoice

            </button>



            <button

              onClick={()=>{

                localStorage.removeItem(
                  "claimedCoupon"
                );

                clearCart();

                navigate("/");

              }}

            >

              🏠 Continue Shopping

            </button>


          </div>



        </div>


      </section>

    );

  }  return (

    <section className="checkout">


      <div className="checkout-title">

        <p>
          Checkout
        </p>

        <h1>
          Complete Your Order 🛒
        </h1>

      </div>



      <div className="checkout-container">



        <div className="checkout-form">


          <h2>
            Delivery Details
          </h2>


          <input

            placeholder="Full Name"

            value={name}

            onChange={(e)=>setName(e.target.value)}

          />



          <input

            placeholder="Phone Number"

            value={phone}

            onChange={(e)=>setPhone(e.target.value)}

          />



          <textarea

            placeholder="Delivery Address"

            value={address}

            onChange={(e)=>setAddress(e.target.value)}

          />



          <h2>
            Payment Method
          </h2>


          <label>

            <input

              type="radio"

              checked={payment==="Cash on Delivery"}

              onChange={()=>setPayment("Cash on Delivery")}

            />

            Cash On Delivery

          </label>


          <label>

            <input

              type="radio"

              checked={payment==="UPI"}

              onChange={()=>setPayment("UPI")}

            />

            UPI

          </label>


          <label>

            <input

              type="radio"

              checked={payment==="Card"}

              onChange={()=>setPayment("Card")}

            />

            Card

          </label>



          <h2>
            Coupon Code
          </h2>


          <div className="coupon-box">


            <input

              value={coupon}

              readOnly

              placeholder="Claim Offer First"

            />


            <button

              onClick={applyCoupon}

            >

              Apply

            </button>


          </div>



          <p className="coupon-message">

            {couponMessage}

          </p>



        </div>
                {/* ==========================
            ORDER SUMMARY
        ========================== */}

        <div className="order-summary">

          <h2>
            Your Order
          </h2>


          {
            cart.length === 0

            ?

            (

              <p className="empty-cart">

                Your Cart is Empty 🛒

              </p>

            )

            :

            (

              cart.map((item)=>(

                <div

                  className="order-item"

                  key={item.id}

                >

                  <img

                    src={item.image}

                    alt={item.name}

                  />


                  <div className="order-info">

                    <h3>

                      {item.name}

                    </h3>


                    <p>

                      Qty : {item.quantity}

                    </p>


                    <p>

                      ₹{item.price}

                    </p>

                  </div>


                  <h4>

                    ₹{item.price * item.quantity}

                  </h4>


                </div>

              ))

            )

          }


          <hr/>


          <div className="price-details">


            <div className="price-row">

              <span>
                Subtotal
              </span>

              <span>
                ₹{subtotal}
              </span>

            </div>



            <div className="price-row">

              <span>
                GST (5%)
              </span>

              <span>
                ₹{gst}
              </span>

            </div>



            <div className="price-row">

              <span>
                Delivery
              </span>

              <span>

                {
                  deliveryCharge === 0

                  ?

                  "FREE"

                  :

                  `₹${deliveryCharge}`

                }

              </span>

            </div>



            <div className="price-row">

              <span>
                Coupon
              </span>

              <span>

                {
                  coupon || "--"
                }

              </span>

            </div>



            <div className="price-row">

              <span>
                Discount
              </span>

              <span>
                - ₹{discount}
              </span>

            </div>


            <hr/>


            <div className="price-row grand-total">


              <h2>
                Grand Total
              </h2>


              <h2>
                ₹{grandTotal}
              </h2>


            </div>


          </div>



          <button

            className="place-order-btn"

            onClick={placeOrder}

          >

            Place Order 🚀

          </button>


        </div>


      </div>


    </section>


  );


}


export default Checkout;