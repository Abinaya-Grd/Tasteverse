import "./CartSidebar.css";

import { useNavigate } from "react-router-dom";


function CartSidebar({

  cart,
  closeCart,
  increaseQuantity,
  decreaseQuantity,
  removeItem

}){


  const navigate = useNavigate();



  const total = cart.reduce(

    (sum,item)=>
    sum + (item.price * item.quantity),

    0

  );





  const handleCheckout = ()=>{


    if(cart.length === 0){

      alert("Your cart is empty 🛒");

      return;

    }


    closeCart();

    navigate("/checkout");


  };






  return(

    <div className="cart-overlay">


      <div className="cart-sidebar">



        <div className="cart-header">


          <h2>
            Your Cart 🛒
          </h2>



          <button onClick={closeCart}>
            ✕
          </button>


        </div>






        {

        cart.length === 0

        ?

        (

          <p className="empty">

            Your cart is empty

          </p>

        )


        :


        (

          cart.map((item)=>(


            <div
              className="cart-item"
              key={item.id}
            >



              <img

                src={item.image}

                alt={item.name}

              />





              <div className="cart-details">


                <h3>
                  {item.name}
                </h3>



                <p>
                  ₹{item.price}
                </p>





                <div className="quantity-box">


                  <button

                  onClick={()=>decreaseQuantity(item.id)}

                  >
                    -
                  </button>




                  <span>
                    {item.quantity}
                  </span>




                  <button

                  onClick={()=>increaseQuantity(item.id)}

                  >
                    +
                  </button>



                </div>





                <button

                className="remove-btn"

                onClick={()=>removeItem(item.id)}

                >

                  Remove 🗑️

                </button>



              </div>




            </div>


          ))

        )

        }





        <div className="cart-total">


          <h3>
            Total : ₹{total}
          </h3>




          <button

          onClick={handleCheckout}

          >

            Checkout 🚀

          </button>



        </div>




      </div>


    </div>

  )


}


export default CartSidebar;