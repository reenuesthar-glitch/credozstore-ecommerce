// import React from "react";
import { Link } from "react-router";
import useBreadCrumb from "../../hooks/useBreadCrumb";

export default function BreadCrumb() {
  const data = useBreadCrumb();
  return (
    <>
      <nav aria-label="breadcrumb">
        <ol class="breadcrumb">
          <li class="breadcrumb-item">
            <Link to="/">Home</Link>
          </li>

          {data.map((item) => (
            <li class="breadcrumb-item">
              {/* <a href="#">{item}</a> */}

              <Link to={item}>{item}</Link>
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
