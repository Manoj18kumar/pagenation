import React, { useEffect, useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [productData, setProductData] = useState([]);
  const [pageNo, setPageNo] = useState(0);
  const [rowPerPage, setRowPerPage] = useState(10);
  const [searchTerm, setSearchTerm] = useState("");

  const fetchProduct = async () => {
    try {
      const response = await fetch("https://dummyjson.com/products?limit=200");
      const data = await response.json();
      setProductData(data.products);
    } catch (error) {
      console.error("Error fetching product data:", error);
    }
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const totalPages = Math.ceil(productData?.length / rowPerPage);
  console.log("totalPages", totalPages);

  const startIndex = pageNo * rowPerPage;
  const endIndex = startIndex + rowPerPage;

  useEffect(() => {
    const clearInterval = setTimeout(() => {
      if (searchTerm === "") {
        fetchProduct();
        return;
      }
      setPageNo(0);
      const filteredData = productData.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase()),
      );
      setProductData(filteredData);
    }, 500);

    return () => clearTimeout(clearInterval);
  }, [searchTerm]);
  console.log("productData", productData);
  return (
    <div>
      {productData?.length > 0 ? (
        <>
          <div className="search-container">
            <input
              placeholder="Search products..."
              className="search"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <div className="product-container">
            {productData?.slice(startIndex, endIndex)?.map((product) => (
              <div className="product-item" key={product.id}>
                <p className="product">{product.title}</p>
                <img
                  src={product.thumbnail}
                  alt={product.title}
                  className="product-img"
                />
              </div>
            ))}
          </div>
        </>
      ) : (
        <p>Loading...</p>
      )}
      <div className="pagination">
        <select
          value={rowPerPage}
          onChange={(e) => {
            setRowPerPage(Number(e.target.value));
            setPageNo(0);
          }}
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
        <button disabled={pageNo === 0} onClick={() => setPageNo(pageNo - 1)}>
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, index) => (
          <button
            onClick={() => setPageNo(index)}
            className={pageNo === index ? "active" : ""}
          >
            {index + 1}
          </button>
        ))}
        <button
          disabled={pageNo === totalPages - 1}
          onClick={() => setPageNo(pageNo + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default App;
