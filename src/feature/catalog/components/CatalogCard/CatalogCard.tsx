import { useDispatch } from 'react-redux';
import './CatalogCard.scss';
import {
  itemAdded,
  itemDeleted,
  itemQuantityChanged,
  type AppDispatch,
  type CartItem,
} from '../../../../app/store';

interface CatalogCardProps {
  item: CartItem;
}

interface CatalogCardActionsProps {
  item: CartItem;
  onAdd: () => void;
  onDecrease: () => void;
  onIncrease: () => void;
}

function CatalogCardActions({ item, onAdd, onDecrease, onIncrease }: CatalogCardActionsProps) {
  if (item.quantity === 0) {
    return (
      <button className="catalog-card__button" type="button" onClick={onAdd}>
        Add to cart
      </button>
    );
  }

  return (
    <div className="catalog-card__quantity">
      <button
        className="catalog-card__quantity-button"
        type="button"
        aria-label={`Decrease ${item.title} quantity`}
        onClick={onDecrease}
      >
        -
      </button>

      <output
        className="catalog-card__quantity-value"
        aria-label={`Quantity in cart: ${item.quantity}`}
        aria-live="polite"
      >
        {item.quantity}
      </output>

      <button
        className="catalog-card__quantity-button"
        type="button"
        aria-label={`Increase ${item.title} quantity`}
        onClick={onIncrease}
      >
        +
      </button>
    </div>
  );
}

function CatalogCard({ item }: CatalogCardProps) {
  const dispatch = useDispatch<AppDispatch>();

  const addToCart = () => {
    dispatch(itemAdded({ ...item, quantity: 1 }));
  };

  const incrementQuantity = () => {
    dispatch(itemQuantityChanged({ id: item.id, quantity: item.quantity + 1 }));
  };

  const decrementQuantity = () => {
    if (item.quantity === 1) {
      dispatch(itemDeleted(item.id));
      return;
    }

    dispatch(itemQuantityChanged({ id: item.id, quantity: item.quantity - 1 }));
  };

  return (
    <li className="catalog-card">
      <img className="catalog-card__image" src={item.image} alt={item.title} loading="lazy" />

      <h3 className="catalog-card__title">{item.title}</h3>
      <p className="catalog-card__price">${item.price.toFixed(2)}</p>

      <CatalogCardActions
        item={item}
        onAdd={addToCart}
        onDecrease={decrementQuantity}
        onIncrease={incrementQuantity}
      />
    </li>
  );
}

export default CatalogCard;
