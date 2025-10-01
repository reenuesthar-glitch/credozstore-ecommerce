import { useEffect, useState } from "react";
import { PRODUCTLIST } from "../mock/products";
import ProductCard from "../components/card";
import BreadCrumb from "../components/bread-crumb";
import { CATEGORY } from "../mock/category";
import { useParams } from "react-router";
import useFilterProduct from "../hooks/useFilterProduct";
import { useDispatch } from "react-redux";
import { addToCart } from "../redux/cartSlice";
import axios from "axios";
import AxiosInstance from "../API/axiosInstance";

const SearchResultsPage = () => {
  const params = useParams();
  const [dataSource, setDataSource] = useState([]);
  const dispatch = useDispatch();
  const [temp, setTemp] = useState(false);
  const [filters, setFilters] = useState({
    category: "",
    brand: "",
    stock: "",
    minPrice: "",
    maxPrice: "",
    rating: "",
  });
  const { filteredProducts } = useFilterProduct({
    filters,
    productList: dataSource,
  });
  // console.log(temp);
  useEffect(() => {
    AxiosInstance.get("/products")
      .then((res) => setDataSource(res.data.products))
      .catch((err) => console.log(err));
  }, []);
  useEffect(() => {
    if (params?.categoryName) {
      setFilters((prev) => ({ ...prev, category: params.categoryName }));
    } else {
      setFilters({
        category: "",
        brand: "",
        stock: "",
        minPrice: "",
        maxPrice: "",
        rating: "",
      });
    }
  }, [params?.categoryName]);
  const handleChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };
  const handleCart = (product) => {
    // console.log("Add to cart", product);
    dispatch(addToCart(product));
  };

  return (
    <div className="container-fluid my-4">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <BreadCrumb />
        <select className="form-select w-auto">
          <option value="relevance">Sort by Relevance</option>
          <option value="priceLowHigh">Price: Low to High</option>
          <option value="priceHighLow">Price: High to Low</option>
          <option value="ratingHighLow">Rating: High to Low</option>
        </select>
      </div>

      <div className="row">
        {/* Filter Section */}
        <div className="col-md-3 mb-4">
          <div className="border rounded p-3 bg-light">
            <h5 className="mb-3">Filters</h5>
            <button
              className="btn btn-sm btn-secondary mb-3"
              onClick={() => setTemp((prev) => !prev)}
            >
              Toggle
            </button>
            <div className="mb-3">
              <label className="form-label">Category</label>
              <select
                className="form-select"
                name="category"
                value={filters.category}
                onChange={handleChange}
              >
                <option value="">All</option>
                {CATEGORY.map((item) => (
                  <option key={item} value={item}>
                    {item.toUpperCase()}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Brand</label>
              <select
                className="form-select"
                name="brand"
                onChange={handleChange}
              >
                <option value="">All</option>
                <option value="Essence">Essence</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Stock</label>
              <select
                className="form-select"
                name="stock"
                onChange={handleChange}
              >
                <option value="">All</option>
                <option value="instock">In Stock</option>
                <option value="outofstock">Out of Stock</option>
              </select>
            </div>

            <div className="mb-3">
              <label className="form-label">Min Price</label>
              <input
                type="number"
                className="form-control"
                name="minPrice"
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Max Price</label>
              <input
                type="number"
                className="form-control"
                name="maxPrice"
                onChange={handleChange}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Minimum Rating</label>
              <select
                className="form-select"
                name="rating"
                onChange={handleChange}
              >
                <option value="">Any</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
              </select>
            </div>
          </div>
        </div>

        {/* Product Results Section */}
        <div className="col-md-9">
          <div className="row row-cols-1 row-cols-md-3 g-4">
            {filteredProducts.length > 0 ? (
              filteredProducts.map((product) => (
                <div key={product.id} className="col col-md-4 col-lg-3">
                  <ProductCard product={product} handleCart={handleCart} />
                </div>
              ))
            ) : (
              <div className="col">
                <p>No products match your filters.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResultsPage;
