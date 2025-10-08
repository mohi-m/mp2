import React from "react";
import { Link, useLocation } from "react-router-dom";
import styles from "./Navbar.module.css";

const Navbar: React.FC = () => {
  const location = useLocation();

  return (
    <nav className={styles.navbar}>
      <div className={styles["nav-content"]}>
        <Link to="/" className={styles["nav-brand"]}>
          <h1 className={styles["nav-title"]}>Pokemon App</h1>
        </Link>
        <ul className={styles["nav-links"]}>
          <li>
            <Link to="/" className={`${styles["nav-link"]} ${location.pathname === "/" ? styles.active : ""}`}>
              List
            </Link>
          </li>
          <li>
            <Link
              to="/gallery"
              className={`${styles["nav-link"]} ${location.pathname === "/gallery" ? styles.active : ""}`}
            >
              Gallery
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
