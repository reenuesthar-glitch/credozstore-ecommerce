import React from "react";
import { useLocation } from "react-router";

export default function useBreadCrumb() {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter((x) => x);

  return pathnames;
}
