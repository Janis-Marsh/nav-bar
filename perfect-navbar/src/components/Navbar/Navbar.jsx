import { useState, useRef, useEffect } from "react";
import NavItem from "./NavItem";
import "./Navbar.css";

const Navbar = ({ brand, items = [], theme = "light" }) => {
  const [openId, setOpenId] = useState(null);
  const navRef = useRef(null);

  const handleToggle = (id) => {
    setOpenId((current) => (current === id ? null : id));
  };

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setOpenId(null);
      }
    };

    const handleOutsideClick = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setOpenId(null);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  return (
    <nav ref={navRef} className={`navbar ${theme}`}>
      <span className="brand">{brand}</span>
      <ul className="nav-list">
        {items.map((item) => (
          <NavItem
            key={item.id}
            item={item}
            isOpen={openId === item.id}
            onToggle={handleToggle}
          />
        ))}
      </ul>
    </nav>
  );
};

export default Navbar;