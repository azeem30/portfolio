import styles from "../styles/Profile.module.css";
import image from "../assets/images/Profile.jpg";
import linkedinIcon from "../assets/images/linkedin.png";
import githubIcon from "../assets/images/github.png";
import codeforcesIcon from "../assets/images/codeforces.png";

function Profile() {
  return (
    <div className={styles.profile}>
      <div className={styles.profileCard}>
        <div className={styles.imageContainer}>
          <img src={image} alt="Profile" className={styles.image} />
        </div>
        <div className={styles.infoContainer}>
          <div className={styles.nameContainer}>
            <p className={styles.name}>Azeem Pinjari</p>
          </div>
          <div className={styles.roleContainer}>
            <p className={styles.role}>21,</p>
            <p className={styles.role}>Software Engineer</p>
          </div>
          <div className={styles.locationContainer}>
            <p className={styles.location}>📍Mumbai, Maharashtra, India</p>
          </div>
        </div>
        <div className={styles.socialContainer}>
          <a
            href="https://www.linkedin.com/in/azeem-pinjari/"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <img
              src={linkedinIcon}
              alt="LinkedIn"
              className={styles.socialIcon}
            />
          </a>
          <a
            href="https://github.com/azeem30"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <img src={githubIcon} alt="GitHub" className={styles.socialIcon} />
          </a>
          <a
            href="https://codeforces.com/profile/azeem"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialLink}
          >
            <img
              src={codeforcesIcon}
              alt="Codeforces"
              className={styles.socialIcon}
            />
          </a>
        </div>
      </div>
    </div>
  );
}

export default Profile;
