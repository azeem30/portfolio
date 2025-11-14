import styles from "../styles/Experience.module.css";
import companyIcon from "../assets/images/company.png";

function Experience() {
  const experienceItems = [
    {
      company: "Sysstecks Solutions LLP",
      role: "Python Developer Intern",
      description: `Engineered a suite of four applications, including File sharing, Form-to-PDF conversion, Image-to-Sketch conversion, and Text-to-Speech, which directly streamlined team workflows and improved productivity by 20%. Achieved a 20% boost in productivity and efficiency as a result of these integrations.`,
      startYear: 2024,
      endYear: 2024,
    },
  ];
  return (
    <div className={styles.experience}>
      {experienceItems.map((item) => (
        <div className={styles.experienceItem} key={item.company + item.role}>
          <div className={styles.imageContainer}>
            <img
              src={companyIcon}
              alt="Company Icon"
              className={styles.companyImage}
            />
          </div>
          <div className={styles.infoContainer}>
            <p className={styles.company}>{item.company}</p>
            <p className={styles.role}>{item.role}</p>
            <p className={styles.description}>{item.description}</p>
            <div className={styles.yearContainer}>
              {item.startYear === item.endYear ? (
                <p className={styles.year}>{item.startYear}</p>
              ) : (
                <div>
                  <p className={styles.year}>{item.startYear}-</p>
                  <p className={styles.year}>{item.endYear}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default Experience;
