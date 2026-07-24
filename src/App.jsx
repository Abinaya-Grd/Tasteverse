import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import FoodMenu from "./components/FoodMenu/FoodMenu";
import CartSidebar from "./components/CartSidebar/CartSidebar";
import Offers from "./components/Offers/Offers";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import Checkout from "./components/Checkout/Checkout";

function App() {

  const [cart, setCart] = useState([]);

  const [showCart, setShowCart] = useState(false);

  const [search, setSearch] = useState("");

 

  const addToCart = (food) => {

    const existingItem = cart.find(
      item => item.id === food.id
    );

    if (existingItem) {

      setCart(

        cart.map(item =>

          item.id === food.id

            ? {
                ...item,
                quantity: item.quantity + 1
              }

            : item

        )

      );

    }

    else {

      setCart([

        ...cart,

        {
          ...food,
          quantity: 1
        }

      ]);

    }

  };

  

  const increaseQuantity = (id) => {

    setCart(

      cart.map(item =>

        item.id === id

          ? {
              ...item,
              quantity: item.quantity + 1
            }

          : item

      )

    );

  };

 

  const decreaseQuantity = (id) => {

    setCart(

      cart.map(item =>

        item.id === id && item.quantity > 1

          ? {
              ...item,
              quantity: item.quantity - 1
            }

          : item

      )

    );

  };

  

  const removeItem = (id) => {

    setCart(

      cart.filter(

        item => item.id !== id

      )

    );

  };


  const clearCart = () => {

    setCart([]);

  };

  return (

    <Routes>

      <Route

        path="/"

        element={

          <>

            <Navbar

              cart={cart}

              openCart={() => setShowCart(true)}

              search={search}

              setSearch={setSearch}

            />

            <Hero cart={cart} />
            <Offers />

            <FoodMenu

              addToCart={addToCart}

              search={search}

            />

            

            <Contact />

            <Footer />

            {

              showCart &&

              <CartSidebar

                cart={cart}

                closeCart={() => setShowCart(false)}

                increaseQuantity={increaseQuantity}

                decreaseQuantity={decreaseQuantity}

                removeItem={removeItem}

              />

            }

          </>

        }

      />

      <Route

        path="/checkout"

        element={

          <Checkout

            cart={cart}

            clearCart={clearCart}

          />

        }

      />

    </Routes>

  );

}

export default App;