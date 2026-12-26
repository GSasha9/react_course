import type { Product } from '../../api/catalogApi';
import CatalogCard from '../CatalogCard/CatalogCard';
import './CatalogList.scss';

interface CatalogListProps {
  items: Product[];
}

function CatalogList({ items }: CatalogListProps) {
  return (
    <ul className="catalog-list">
      {items.map((item) => (
        <CatalogCard item={item} key={item.id} />
      ))}
    </ul>
  );
}

export default CatalogList;
