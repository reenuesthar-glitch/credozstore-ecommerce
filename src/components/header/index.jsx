import { Link, NavLink, useNavigate } from "react-router";
import { CATEGORY } from "../../mock/category";

import useAuthContext from "../../hooks/useAuthContext";
import { useSelector } from "react-redux";

const Header = () => {
  // Get AuthContext value, handle null context gracefully
  const context = useAuthContext();
  const cartItem = useSelector((state) => state.cart.length);
  // console.log(context, "=========");
  // Optionally, you can provide fallback UI or logic if context is null
  const navigate = useNavigate();
  const handleLogout = () => {
    context.logout((msg) => {
      console.log(msg);
      navigate("/");
    });
  };
  return (
    <>
      <header className="bg-dark shadow-sm sticky-top">
        <div className="container-fluid py-2">
          <div className="row align-items-center">
            {/* Title */}
            <div className="col-md-3 col-6">
              <h4 className="mb-0 fw-bold text-primary">
                <Link className="text-decoration-none" to="/">
                  Credz<span className="text-warning">Store</span>
                </Link>
              </h4>
            </div>

            {/* Search Bar */}
            <div className="col-md-5 d-none d-md-block">
              <form className="d-flex">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search products..."
                  aria-label="Search"
                />
                <button className="btn btn-outline-primary" type="submit">
                  <i className="bi bi-search"></i>
                </button>
              </form>
            </div>

            {/* Action Buttons */}
            <div className="col-md-4 col-6 text-end">
              <button className="btn btn-outline-light me-2">
                <i className="bi bi-heart"></i>
              </button>
              <button
                className="btn btn-outline-light me-2 position-relative"
                onClick={() => navigate("/cart")}
              >
                <i className="bi bi-cart"></i>
                <span
                  className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger"
                  style={{ fontSize: "0.6rem" }}
                >
                  {cartItem}
                  <span className="visually-hidden">unread messages</span>
                </span>
              </button>
              {context.isLoggedIn ? (
                <button className="btn btn-primary" onClick={handleLogout}>
                  <i className="bi bi-person-circle me-1 "></i> Logout
                </button>
              ) : (
                <button
                  className="btn btn-primary"
                  onClick={() => navigate("/login")}
                >
                  <i className="bi bi-person-circle me-1 "></i> Login
                </button>
              )}
            </div>
          </div>

          {/* Mobile Search Bar */}
          <div className="row mt-2 d-md-none">
            <div className="col-12">
              <form className="d-flex">
                <input
                  className="form-control me-2"
                  type="search"
                  placeholder="Search..."
                  aria-label="Search"
                />
                <button className="btn btn-outline-primary" type="submit">
                  <i className="bi bi-search"></i>
                </button>
              </form>
            </div>
          </div>
        </div>
      </header>
      <nav className="navbar navbar-expand-lg bg-light border-bottom mb-3 w-100">
        <div className="container-fluid">
          <ul className="nav nav-pills nav-fill w-100">
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""} text-dark`
                }
                to="/"
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item dropdown">
              <NavLink
                className="nav-link dropdown-toggle"
                to="/category"
                id="categoryDropdown"
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                Category
              </NavLink>
              <ul className="dropdown-menu" aria-labelledby="categoryDropdown">
                {CATEGORY.slice(0, 7).map((item) => (
                  <li key={item}>
                    <NavLink className="dropdown-item" to={`/category/${item}`}>
                      {item.toUpperCase()}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#">
                Fashion
              </a>
            </li>
            <li className="nav-item">
              <NavLink
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""} text-dark`
                }
                to="/cart"
              >
                Cart
              </NavLink>
            </li>
            <li className="nav-item">
              <a className="nav-link text-dark" href="#">
                Favourite
              </a>
            </li>
          </ul>
        </div>
      </nav>
    </>
  );
};

export default Header;
