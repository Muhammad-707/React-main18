import React from "react";
import { NavLink } from "react-router";

const navLists = [
  {
    path: "/",
    title: "Home",
  },
  {
    path: "/Category",
    title: "Category",
  },
  {
    path: "/Contact",
    title: "Contact",
  }
];
export default function Navlists() {
  return (
    <>
      {navLists.map((navList) => (
        <NavLink
          style={({ isActive }) => ({
            fontWeight: isActive ? "bold" : "normal",
            color: isActive ? "#2563eb" : "#111827",
            textDecoration: isActive ? "underline" : "none",
            textUnderlineOffset: 5,
          })}
          key={navList.title}
          to={navList.path}
        >
          {navList.title}
        </NavLink>
      ))}
    </>
  );
}
