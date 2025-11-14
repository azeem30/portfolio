import styles from "../styles/Education.module.css";
import collegeIcon from "../assets/images/college.png";

function Education() {
  const educationItems = [
    {
      institution: "Mumbai University",
      degree: "Bachelors of Engineering",
      specialization: "Information Technology",
      startYear: 2021,
      endYear: 2025,
    },
    {
      institution: "Keraleeya Samaajam Model College",
      degree: "Higher Secondary Education",
      specialization: "Science",
      startYear: 2019,
      endYear: 2021,
    },
    {
      institution: "Oxford School",
      degree: "Secondary Education",
      specialization: "General",
      startYear: 2009,
      endYear: 2019,
    },
  ];

  return (
    <div className={styles.education}>
      {educationItems.map((item) => (
        <div key={item.degree} className={styles.educationItem}>
          <div className={styles.imageContainer}>
            <img
              src={collegeIcon}
              alt="College Icon"
              className={styles.collegeImage}
            />
          </div>
          <div className={styles.infoContainer}>
            <p className={styles.degree}>{item.degree}</p>
            <p className={styles.specialization}>{item.specialization}</p>
            <p className={styles.institution}>{item.institution}</p>
            <div className={styles.yearContainer}>
              <p className={styles.year}>{item.startYear}-</p>
              <p className={styles.year}>{item.endYear}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Education;
