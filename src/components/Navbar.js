import { NavLink } from "react-router-dom";
import styles from "../styles/Navbar.module.css";

function Navbar() {
  const navItems = [
    { to: "/", label: "PROFILE" },
    { to: "/education", label: "EDUCATION" },
    { to: "/experience", label: "EXPERIENCE" },
    { to: "/projects", label: "PROJECTS" },
    { to: "/skills", label: "SKILLS" },
    { to: "/achievements", label: "ACHIEVEMENTS" },
  ];
  return (
    <div className={styles.navbar}>
      {navItems.map((navItem) => (
        <NavLink
          key={navItem.to}
          to={navItem.to}
          className={({ isActive }) =>
            isActive ? `${styles.link} ${styles.active}` : styles.link
          }
        >
          {navItem.label}
        </NavLink>
      ))}
    </div>
  );
}

export default Navbar;
