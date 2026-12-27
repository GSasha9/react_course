import { useEffect, useState } from 'react';
import { getProducts, type Product } from '../../feature/catalog/api/catalogApi';
import CatalogList from '../../feature/catalog/components/CatalogList/CatalogList';
import type { RootState } from '../../app/store';
import { useSelector } from 'react-redux';

function CatalogRout() {
  const [products, setProducts] = useState<Product[]>([]);
  const cart = useSelector((state: RootState) => state.cart);

  useEffect(() => {
    const getProductList = async () => {
      const data = await getProducts();

      if (data) {
        setProducts(data);
      }
    };

    getProductList();
  }, []);

  const items = products.map((el) => {
    const quantity = cart.items.find((item) => el.id === item.id)?.quantity ?? 1;
    return { ...el, quantity };
  });

  return <CatalogList items={items} />;
}

export default CatalogRout;
