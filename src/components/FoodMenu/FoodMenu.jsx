import "./FoodMenu.css";


const foods = [

  {
    id:1,
    name:"Cheese Burger",
    price:299,
    rating:"4.8 ⭐",
    image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
  },


  {
    id:2,
    name:"Italian Pizza",
    price:499,
    rating:"4.9 ⭐",
    image:"https://images.unsplash.com/photo-1513104890138-7c749659a591"
  },


  {
    id:3,
    name:"Creamy Pasta",
    price:399,
    rating:"4.7 ⭐",
    image:"https://images.unsplash.com/photo-1473093295043-cdd812d0e601"
  },


  {
    id:4,
    name:"Fresh Salad",
    price:249,
    rating:"4.6 ⭐",
    image:"https://images.unsplash.com/photo-1512621776951-a57141f2eefd"
  },


  {
    id:5,
    name:"Chicken Wings",
    price:349,
    rating:"4.8 ⭐",
    image:"https://images.unsplash.com/photo-1527477396000-e27163b481c2"
  },


  {
    id:6,
    name:"Chocolate Cake",
    price:299,
    rating:"4.9 ⭐",
    image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587"
  }


];





function FoodMenu({addToCart, search}){


  const filteredFoods = foods.filter((food)=>

    food.name
    .toLowerCase()
    .includes(search.toLowerCase())

  );





  return(


    <section 
      className="food-section"
      id="menu"
    >



      <div className="section-title">


        <p>
          Our Menu
        </p>



        <h2>
          Popular Delicious Foods 🍽️
        </h2>


      </div>





      <div className="food-container">



        {

          filteredFoods.length > 0 ?


          (

            filteredFoods.map((food)=>(


              <div 
                className="food-card"
                key={food.id}
              >




                <img

                  src={food.image}

                  alt={food.name}

                />





                <div className="food-info">



                  <h3>
                    {food.name}
                  </h3>





                  <div className="rating">

                    {food.rating}

                  </div>





                  <h4>
                    ₹{food.price}
                  </h4>





                  <button

                    onClick={()=>
                      addToCart(food)
                    }

                  >

                    Add To Cart 🛒


                  </button>





                </div>




              </div>


            ))


          )


          :


          (

            <h3 className="no-food">

              No Food Found 😔


            </h3>


          )

        }



      </div>



    </section>


  )


}



export default FoodMenu;