import { useDispatch } from 'react-redux';
import './CatalogCard.scss';
import { itemAdded, type CartItem } from '../../../../app/store';
import { useState } from 'react';

interface CatalogCardProps {
  item: CartItem;
}

function CatalogCard({ item }: CatalogCardProps) {
  const [quantity, setQuantity] = useState<number>(1);

  const dispatch = useDispatch();

  const incrementQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decrementQuantity = () => {
    setQuantity((prev) => Math.max(1, prev - 1));
  };

  const addToCart = () => {
    dispatch(itemAdded({ ...item, quantity }));
  };

  return (
    <li className="catalog-card">
      <img className="catalog-card__image" src={item.image} alt={item.title} loading="lazy" />

      <h3 className="catalog-card__title">{item.title}</h3>
      <p className="catalog-card__price">${item.price.toFixed(2)}</p>

      <div className="catalog-card__quantity" aria-label="Quantity">
        <button
          className="catalog-card__quantity-button"
          type="button"
          aria-label="Decrease quantity"
          onClick={decrementQuantity}
        >
          -
        </button>

        <output className="catalog-card__quantity-value" aria-live="polite">
          {quantity}
        </output>

        <button
          className="catalog-card__quantity-button"
          type="button"
          aria-label="Increase quantity"
          onClick={incrementQuantity}
        >
          +
        </button>
      </div>

      <button className="catalog-card__button" type="button" onClick={addToCart}>
        {quantity > 1 ? 'Add more to cart' : 'Add to cart'}
      </button>
    </li>
  );
}

export default CatalogCard;
