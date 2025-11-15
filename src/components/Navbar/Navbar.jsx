import React, { useState } from "react";
import style from "./Navbar.module.css";
import { Link, useLocation } from "react-router-dom";
import { asset } from "../../assets/asset";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const location = useLocation();
  const links = [
    { name: "Home", path: "/" },
    { name: "About", path: "/About" },
    { name: "Projects", path: "/Projects" },
    { name: "Contacts", path: "/Contacts" },
  ];

  function handleOpen() {
    setOpen(true);
  }
  function handleClose() {
    setOpen(false);
  }
  return (
    <div className={`${style.navbar}`}>
      <div className={style.profile}>
        <img src={asset.pic} alt="" onClick={handleOpen} />
      </div>
      <ul
        id={style.navbar}
        className={`${isActive ? style.active : ""} ${
          open ? style.open : style.close
        }`}
      >
        <img
          src={asset.close}
          alt=""
          className={style.times}
          onClick={handleClose}
        />
        {links.map((link, index) => (
          <li
            key={index}
            className={location.pathname === link.path ? style.active : ""}
          >
            <Link
              to={link.path}
              className={location.pathname === link.path ? style.active : ""}
            >
              {link.name}
            </Link>
          </li>
        ))}
        {/* <i id={style.close} className="far fa-times" onClick={close}></i> */}
      </ul>
    </div>
  );
};

export default Navbar;
