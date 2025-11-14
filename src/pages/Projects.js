import styles from "../styles/Projects.module.css";
import githubIcon from "../assets/images/github.png";
import reactIcon from "../assets/images/react.png";
import javascriptIcon from "../assets/images/javascript.png";
import javaIcon from "../assets/images/java.png";
import pythonIcon from "../assets/images/python.png";
import mysqlIcon from "../assets/images/mysql.png";

function Projects() {
  const projectItems = [
    {
      link: `https://github.com/insightQ-A`,
      title: "InsightQA",
      description: `A web-based AI application for generation and assessment of descriptive questions and answers, resulting in a 40% reduction in grading time and enabling instructors to focus on enhancing student engagement and learning outcomes. Enabled teachers to efficiently schedule tests, customize questionnaires, and utilize AI for generating question-answer pairs from custom documents. This automation optimized the testing process by 70%, delivering a seamless experience for both students and educators.`,
      technology: [
        {
          icon: reactIcon,
          name: "React",
        },
        {
          icon: pythonIcon,
          name: "Python",
        },
        {
          icon: mysqlIcon,
          name: "MySQL",
        },
      ],
      startYear: 2023,
      endYear: 2025,
    },
    {
      link: `https://github.com/saegems`,
      title: "saegems",
      description: `Developed an end-to-end encrypted messaging desktop application focused on security and privacy of conversations. Qt5 framework of Python ensures that the desktop application supports various Operating Systems like Windows, Linux and macOS effortlessly`,
      technology: [
        {
          icon: javaIcon,
          name: "Java",
        },
        {
          icon: pythonIcon,
          name: "Python",
        },
        {
          icon: javascriptIcon,
          name: "JavaScript",
        },
      ],
      startYear: 2025,
      endYear: 2025,
    },
    {
      link: `https://github.com/denoland/deno/pull/30927`,
      title: "Deno: An Open Source Contribution",
      description: `Spearheaded the resolution of a critical bug within Deno, submitting a well-documented pull request that adhered to strict security standards and improved developer workflow by 15%. Collaborated with the Deno open-source community, submitting a well-documented pull request with a targeted fix, adhering to Deno’s strict security and code quality standards, and ensuring compatibility across JavaScript and TypeScript environments.`,
      technology: [
        {
          icon: javascriptIcon,
          name: "JavaScript",
        },
      ],
      startYear: 2025,
      endYear: 2025,
    },
  ];

  return (
    <div className={styles.projects}>
      {projectItems.map((item) => (
        <div key={item.name} className={styles.projectItem}>
          <div className={styles.imageContainer}>
            <img src={githubIcon} alt={item.name} className={styles.image} />
          </div>
          <div className={styles.header}>
            <a
              href={item.link}
              target="_blank"
              rel="noreferrer opener"
              className={styles.title}
            >
              {item.title}
            </a>
            <div className={styles.chips}>
              {item.technology.length > 0 &&
                item.technology.map((tech) => (
                  <div className={styles.iconContainer}>
                    <img
                      src={tech.icon}
                      alt={tech.icon + item.title}
                      className={styles.icons}
                    />
                    <p className={styles.iconText}>{tech.name}</p>
                  </div>
                ))}
            </div>
          </div>
          <div className={styles.descriptionContainer}>
            <p className={styles.description}>{item.description}</p>
          </div>
          {item.startYear === item.endYear ? (
            <div className={styles.yearContainer}>
              <p className={styles.year}>{item.startYear}</p>
            </div>
          ) : (
            <div className={styles.yearContainer}>
              <p className={styles.year}>{item.startYear}-</p>
              <p className={styles.year}>{item.endYear}</p>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default Projects;
