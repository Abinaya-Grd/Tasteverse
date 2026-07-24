import "./Offers.css";
import { useState } from "react";

const offers = [
  {
    id: 1,
    title: "Flat 20% OFF",
    code: "FLAT20",
    description: "20% discount on all orders above ₹499",
    color: "#ff6b35",
    icon: "🔥"
  },
  {
    id: 2,
    title: "Welcome ₹100 OFF",
    code: "WELCOME100",
    description: "₹100 OFF on your first order",
    color: "#4CAF50",
    icon: "🎉"
  },
  {
    id: 3,
    title: "Free Delivery",
    code: "FREEDEL",
    description: "Free delivery on any order",
    color: "#3B82F6",
    icon: "🚚"
  },
  {
    id: 4,
    title: "Burger ₹50 OFF",
    code: "BURGER50",
    description: "₹50 OFF on Burger Orders",
    color: "#F59E0B",
    icon: "🍔"
  }
];

function Offers() {

  const [copied, setCopied] = useState("");

  const claimOffer = (offer) => {

    const couponData = {

      code: offer.code,

      title: offer.title,

      claimed: true,

      used: false,

      claimedAt: new Date().toISOString()

    };

    localStorage.setItem(

      "claimedCoupon",

      JSON.stringify(couponData)

    );

    navigator.clipboard.writeText(offer.code);

    setCopied(offer.code);

    setTimeout(() => {

      setCopied("");

    }, 2000);

  };

  return (

    <section
      className="offers"
      id="offers"
    >

      <div className="offers-title">

        <p>
          Best Deals
        </p>

        <h2>
          Today's Special Offers 🎁
        </h2>

      </div>

      <div className="offers-container">

        {

          offers.map((offer) => (

            <div

              key={offer.id}

              className="offer-card"

              style={{
                borderTop: `5px solid ${offer.color}`
              }}

            >

              <div className="offer-icon">

                {offer.icon}

              </div>

              <h2>

                {offer.title}

              </h2>

              <p>

                {offer.description}

              </p>

              <h3>

                {offer.code}

              </h3>

              <button

                onClick={() => claimOffer(offer)}

              >

                {

                  copied === offer.code

                    ? "✅ Coupon Claimed"

                    : "Claim Offer"

                }

              </button>

            </div>

          ))

        }

      </div>

    </section>

  );

}

export default Offers;