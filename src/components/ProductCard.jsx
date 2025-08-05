import React from 'react'
import bur1 from '../assets/bur1.jpeg'
import biryani from '../assets/biryani.jpeg'
import pasta from '../assets/pasta.jpeg'
import pratha from '../assets/pratha.jpeg'


const ProductCard = () => {
  return (
   <div className="main-1">
    <div className="card">
      <img
        src={bur1}
        alt="Delicious Food"
        className="card-img"
      />
      <div className="card-body">
        <h2 className="card-title">Tasty Burger</h2>
        <p className="card-desc">Spicy, flavorful and perfect for your cravings!</p>
        <div className="btn">

        <button className='btn-1'>Add to cart</button>
        <button className='btn-1'>Buy now</button>
        </div>
      </div>
    </div>
       <div className="card">
      <img
        src={biryani}
        alt="Delicious Food"
        className="card-img"
      />
      <div className="card-body">
        <h2 className="card-title">Spicy Biryani</h2>
        <p className="card-desc">Spicy, flavorful and perfect for your cravings!</p>
        <div className="btn">

        <button className='btn-1'>Add to cart</button>
        <button className='btn-1'>Buy now</button>
        </div>
      </div>
    </div>
       <div className="card">
      <img
        src={pasta}
        alt="Delicious Food"
        className="card-img"
      />
      <div className="card-body">
        <h2 className="card-title">Delicious Pasta</h2>
        <p className="card-desc">Spicy, flavorful and perfect for your cravings!</p>
        <div className="btn">

        <button className='btn-1'>Add to cart</button>
        <button className='btn-1'>Buy now</button>
        </div>
      </div>
    </div>
       <div className="card">
      <img
        src={pratha}
        alt="Delicious Food"
        className="card-img"
      />
      <div className="card-body">
        <h2 className="card-title">Yummy Pratha</h2>
        <p className="card-desc">Spicy, flavorful and perfect for your cravings!</p>
        <div className="btn">

        <button className='btn-1'>Add to cart</button>
        <button className='btn-1'>Buy now</button>
        </div>
      </div>
    </div>
   </div>
  )
}

export default ProductCard
