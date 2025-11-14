import styles from "../styles/Achievements.module.css";
import medalIcon from "../assets/images/medal.png";

function Achievements() {
  const achievementItems = [
    `Achieved a maximum rating of 1308 on Codeforces.`,
    `1st runner up in Summer Project Competition held at Fr. Conceicao Rodrigues Institute of Technology, Vashi.`,
  ];
  return (
    <div className={styles.achievements}>
      {achievementItems.map((item) => (
        <div key={item} className={styles.achievementItem}>
          <div className={styles.iconContainer}>
            <img src={medalIcon} alt="medal" className={styles.icon} />
          </div>
          <p className={styles.text}>{item}</p>
        </div>
      ))}
    </div>
  );
}

export default Achievements;
