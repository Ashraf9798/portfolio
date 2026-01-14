import React from 'react'
import styles from "./Hero.module.css";
export const Hero = () => {
  return (
    <section className={styles.container} >
        <div className={styles.content}>
            <h1 className={styles.title}>Hi, I'm Ashraf Ali</h1>
            <p className={styles.description} >
                <strong>Full-Stack MERN Developer (React | Node.js | MongoDB)</strong> <br />
                Building scalable and secure web applications.
            </p>
            <a href="/assets/resume/Ashraf_Ali_Backend_MERN_Developer.pdf" target="_blank" rel="noopener noreferrer" className={styles.contactBtn}>
              Download Resume
            </a>

        </div>
        <img
        src={"/assets/hero/HeroImage.png"}
        alt="Hero image of me"
        className={styles.heroImg}
      />
      <div className={styles.topBlur} />
      <div className={styles.bottomBlur} />

    </section>

  )
}
