import type { Product } from '../../api/catalogApi';
import './CatalogCard.scss';

interface CatalogCardProps {
  item: Product;
}

function CatalogCard({ item }: CatalogCardProps) {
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
        >
          -
        </button>
        <output className="catalog-card__quantity-value" aria-live="polite"></output>
        <button
          className="catalog-card__quantity-button"
          type="button"
          aria-label="Increase quantity"
        >
          +
        </button>
      </div>
      <button className="catalog-card__button" type="button">
        Add to cart
      </button>
    </li>
  );
}

export default CatalogCard;
