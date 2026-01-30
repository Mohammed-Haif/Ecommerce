import React, { useContext } from 'react'
import './PlaceOrder.css'
import { StoreContext } from '../../components/Context/StoreContext'
import { Link } from 'react-router-dom'

const PlaceOrder = () => {
  const{getTotalAmount}=useContext(StoreContext)

   const subtotal = getTotalAmount();
  const deliveryFee = subtotal * 0.02; // ✅ 2% of subtotal
  const total = subtotal + deliveryFee;

  return (
    <div>PlaceOrder
    <form className='place-order'>
      <div className="place-order-left">
         <p className='title'>Delivery information</p>
         <div className="multi-fields">
          <input type="text" placeholder='First Nmae' />
          <input type="text" placeholder='Last Name' />
         </div>
         <input type="text" placeholder='Email address'/>
         <input type="text" placeholder='street' />
        < div className="multi-fields">
          <input type="text" placeholder='City' />
          <input type="text" placeholder='state' />
          <div className="multi-fields">
          <input type="text" placeholder='Pin code' />
          
         </div>
         </div>
         <input type="text" placeholder='Phone' />
      </div>
      <div className="place-order-right">
        
       <div className="cart-bottom">
        <div className="cart-total">
          <h2 className="text-2xl font-bold">Cart Total</h2>

          <div className="cart-total-details">
            <p>Subtotal</p>
            <p>₹{subtotal.toFixed(2)}</p>
          </div>

          <div className="cart-total-details">
            <p>Tax (2%)</p>
            <p>₹{deliveryFee.toFixed(2)}</p>
          </div>

          <hr />

          <div className="cart-total-details">
            <b>Total</b>
            <h1>₹{total.toFixed(2)}</h1>
          </div>

           <Link to='/PaymentMethods'> <button className='bg-black'>PROCEED TO PAYMENT</button> </Link>
        </div>
      </div>

      </div>
    </form>
    </div>

  )
}

export default PlaceOrder
