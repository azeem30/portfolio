import styles from "../styles/Skills.module.css";
import reactIcon from "../assets/images/react.png";
import javascriptIcon from "../assets/images/javascript.png";
import javaIcon from "../assets/images/java.png";
import mysqlIcon from "../assets/images/mysql.png";
import linuxIcon from "../assets/images/linux.png";
import gcpIcon from "../assets/images/gcp.png";
import pythonIcon from "../assets/images/python.png";

function Skills() {
  const skillItems = [
    {
      icon: reactIcon,
      name: "React",
    },
    {
      icon: javascriptIcon,
      name: "JavaScript",
    },
    {
      icon: javaIcon,
      name: "Java",
    },
    {
      icon: mysqlIcon,
      name: "MySQL",
    },
    {
      icon: linuxIcon,
      name: "Linux",
    },
    {
      icon: gcpIcon,
      name: "Google Cloud",
    },
    {
      icon: pythonIcon,
      name: "Python",
    },
  ];

  return (
    <div className={styles.skills}>
      {skillItems.map((item) => (
        <div key={item.name} className={styles.skillItem}>
          <div className={styles.skillContainer}>
            <img src={item.icon} alt={item.name} className={styles.skillIcon} />
            <p className={styles.skillName}>{item.name}</p>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Skills;
