import { useState } from "react";
import styles from "./Navigation.module.css";
import { NavLink } from "react-router";
import { Menu4, X } from "reicon-react";

export const Navigation = () => {
  const [displayMenu, setDisplayMenu] = useState(false);

  return (
    <div className={styles["nav-container"]}>
      <div className={styles["menu-cont"]}>
        <Menu4 onClick={() => setDisplayMenu(!displayMenu)} />
      </div>

      <div
        className={
          displayMenu
            ? styles["links-cont"]
            : `${styles["hidden"]} ${styles["links-cont"]}`
        }
      >
        <div className={displayMenu ? styles["menu-close"] : styles["hidden"]}>
          <X color="white" onClick={() => setDisplayMenu(!displayMenu)}></X>
        </div>

        <NavLink
          onClick={() => setDisplayMenu(!displayMenu)}
          className={({ isActive }) =>
            isActive ? styles["link-active"] : styles["link"]
          }
          to="/"
        >
          Health
        </NavLink>
        <NavLink
          onClick={() => setDisplayMenu(!displayMenu)}
          className={({ isActive }) =>
            isActive ? styles["link-active"] : styles["link"]
          }
          to="/technology"
        >
          Technology
        </NavLink>
        <NavLink
          onClick={() => setDisplayMenu(!displayMenu)}
          className={({ isActive }) =>
            isActive ? styles["link-active"] : styles["link"]
          }
          to="/science"
        >
          Science
        </NavLink>
        <NavLink
          onClick={() => setDisplayMenu(!displayMenu)}
          className={({ isActive }) =>
            isActive ? styles["link-active"] : styles["link"]
          }
          to="/education"
        >
          Education
        </NavLink>
        <NavLink
          onClick={() => setDisplayMenu(!displayMenu)}
          className={({ isActive }) =>
            isActive ? styles["link-active"] : styles["link"]
          }
          to="/finance"
        >
          Finance
        </NavLink>
        <NavLink
          onClick={() => setDisplayMenu(!displayMenu)}
          className={({ isActive }) =>
            isActive ? styles["link-active"] : styles["link"]
          }
          to="/business"
        >
          Business
        </NavLink>
      </div>
    </div>
  );
};
