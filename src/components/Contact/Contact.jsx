import React from "react";
import styles from "./Contact.module.css"

export const Contact=()=>{
    return(
    <footer id="contact" className={styles.container}>
        <div className={styles.text}>
            <h2>Contact</h2>
            <p>Feel free to reach out</p>
        </div>
        <ul className={styles.links}>
            <li className={styles.link}>
                <img src={"assets/contact/emailIcon.png"} alt="Email icon"/>
                <a href="mailto:aliashraf979879@gmail.com">aliashraf979879@gmail.com</a>
            </li>
            <li className={styles.link}>
                <img src={"assets/contact/linkedinIcon.png"} alt="LinkedIn icon"/>
                <a href="https://www.linkedin.com/in/ashrafali9798">linkedin.com/in/ashrafali9798</a>
            </li>
            <li className={styles.link}>
                <img src={"assets/contact/githubIcon.png"} alt="Github icon"/>
                <a href="https://github.com/Ashraf9798">github.com/Ashraf9798</a>
            </li>
            
        </ul>
    </footer>
    )
}

export default Contact;