import styles from "../styles/Main.module.css";
import Navbar from "../components/Navbar";

function Main({ children }) {
  return (
    <div className={styles.wrapper}>
      <Navbar />
      <div className={styles.content}>{children}</div>
    </div>
  );
}

export default Main;
