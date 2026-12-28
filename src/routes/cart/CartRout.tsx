import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  clearCart,
  itemDeleted,
  itemQuantityChanged,
  type AppDispatch,
  type RootState,
} from '../../app/store';
import './CartRout.scss';

function CartRout() {
  const cart = useSelector((state: RootState) => state.cart);
  const dispatch = useDispatch<AppDispatch>();

  const changeQuantity = (id: number, quantity: number) => {
    dispatch(itemQuantityChanged({ id, quantity }));
  };

  return (
    <section className="cart-page" aria-labelledby="cart-title">
      <div className="cart-page__heading">
        <div>
          <p className="cart-page__eyebrow">Your order</p>
          <h1 className="cart-page__title" id="cart-title">
            Shopping cart
          </h1>
        </div>

        {cart.items.length > 0 && (
          <button className="cart-page__clear" type="button" onClick={() => dispatch(clearCart())}>
            Clear cart
          </button>
        )}
      </div>

      {cart.items.length === 0 ? (
        <div className="cart-page__empty">
          <p>Your cart is empty.</p>
          <Link className="cart-page__shop-link" to="/">
            Browse products
          </Link>
        </div>
      ) : (
        <div className="cart-page__layout">
          <ul className="cart-page__list" aria-label="Cart items">
            {cart.items.map((item) => (
              <li className="cart-item" key={item.id}>
                <img
                  className="cart-item__image"
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="cart-item__details">
                  <h2 className="cart-item__title">{item.title}</h2>
                  <p className="cart-item__price">${item.price.toFixed(2)}</p>

                  <div className="cart-item__controls">
                    <div className="cart-item__quantity" aria-label="Quantity">
                      <button
                        type="button"
                        aria-label={`Decrease quantity of ${item.title}`}
                        onClick={() => changeQuantity(item.id, item.quantity - 1)}
                        disabled={item.quantity === 1}
                      >
                        -
                      </button>
                      <output aria-live="polite">{item.quantity}</output>
                      <button
                        type="button"
                        aria-label={`Increase quantity of ${item.title}`}
                        onClick={() => changeQuantity(item.id, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>

                    <button
                      className="cart-item__remove"
                      type="button"
                      onClick={() => dispatch(itemDeleted(item.id))}
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <p className="cart-item__subtotal">${(item.quantity * item.price).toFixed(2)}</p>
              </li>
            ))}
          </ul>

          <aside className="cart-summary" aria-label="Cart summary">
            <h2 className="cart-summary__title">Summary</h2>
            <dl>
              <div>
                <dt>Total items</dt>
                <dd>{cart.totalItemsCount}</dd>
              </div>
              <div className="cart-summary__total">
                <dt>Total price</dt>
                <dd>${cart.totalPrice.toFixed(2)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </section>
  );
}

export default CartRout;
