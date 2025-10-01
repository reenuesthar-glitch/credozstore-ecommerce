import { useMemo } from "react";

export default function useFilterProduct({ filters, productList }) {
  const filteredProducts = useMemo(() => {
    const { category, brand, stock, minPrice, maxPrice, rating } = filters;
    console.log("Filters:", filters);
    return productList.filter((product) => {
      return (
        (!category || product.category === category) &&
        (!brand || product.brand === brand) &&
        (!stock ||
          (stock === "instock" && product.stock > 0) ||
          (stock === "outofstock" && product.stock === 0)) &&
        (!minPrice || product.price >= parseFloat(minPrice)) &&
        (!maxPrice || product.price <= parseFloat(maxPrice)) &&
        (!rating || product.rating >= parseFloat(rating))
      );
    });
  }, [filters, productList]);

  return { filteredProducts };
}
