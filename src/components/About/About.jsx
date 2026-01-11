import React from 'react'
import styles from "./About.module.css"
const About = () => {
  return (
    <section className={styles.container} id="about">
       <h2 className={styles.title}>About</h2>
       <div className={StyleSheet.content}><img src={"/assets/about/aboutImage.png"}
       alt="Me sitting with a laptop" className={styles.aboutImage}/>

       <ul className={styles.aboutItems}>
         <li className={styles.aboutItem}>
          <img src={"/assets/about/cursorIcon.png"} alt="Cursor Icon"></img>
          <div className={styles.aboutItemText}>
            <h3>Frontend</h3>
            <p>
              Building responsive, accessible, and performance-optimized user interfaces with modern frontend tools.
            </p>
          </div>
         </li>
         <li className={styles.aboutItem}>
          <img src={"/assets/about/serverIcon.png"} alt="Server Icon"></img>
          <div className={styles.aboutItemText}>
            <h3>Backend</h3>
            <p>
              Developing secure, scalable backend systems and RESTful APIs with a focus on performance and clean architecture.
            </p>
          </div>
         </li>
         <li className={styles.aboutItem}>
          <img src={"/assets/about/uiIcon.png"} alt="Ui Icon"></img>
          <div className={styles.aboutItemText}>
            <h3>UI / Design</h3>
            <p>
              Designing clean, intuitive interfaces and creating consistent, reusable UI components for web applications.
            </p>
          </div>
         </li>
       </ul>
       </div>
    </section>


  )
}
export default About