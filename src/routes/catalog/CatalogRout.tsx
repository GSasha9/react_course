import { useEffect, useState } from 'react';
import { getProducts, type Product } from '../../feature/catalog/api/catalogApi';
import CatalogList from '../../feature/catalog/components/CatalogList/CatalogList';

function CatalogRout() {
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => {
    const getProductList = async () => {
      const data = await getProducts();

      if (data) setProducts(data);
    };

    getProductList();
  }, []);
  return <CatalogList items={products} />;
}

export default CatalogRout;
