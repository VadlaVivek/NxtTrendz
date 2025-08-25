// Write your code here
import CartContext from '../../context/CartContext'
import './index.css'

const CartSummary = () => (
  <CartContext.Consumer>
    {value => {
      const {cartList} = value
      let total = 0
      cartList.forEach(eachCartItem => {
        total += eachCartItem.price * eachCartItem.quantity
      })
      return (
        <div className="summary-container">
          <h1 className="summary-heading">
            Order Total:{' '}
            <span>
              Rs {total}
              /-
            </span>
          </h1>
          <p className="para">{cartList.length} items in cart</p>
          <button type="button" className="checkout-btn">
            CheckOut
          </button>
        </div>
      )
    }}
  </CartContext.Consumer>
)

export default CartSummary
