import Button from "../Button/Button";
import styles from "./Contact.module.css";
import { MdMessage } from "react-icons/md";
import { IoIosCall } from "react-icons/io";
import { MdEmail } from "react-icons/md";
import { useState } from "react";

const Contact = () => {
  const [name, setName] = useState("harsh");

  const onSubmit = (event) => {
    event.preventDefault();
    console.log("submit");
    setName(event.target[0].value);
  };

  return (
    <section className={styles.container}>
      <div className={styles.contact_form}>
        <div className={styles.top_btn}>
          <Button text="VIA SUPPORT CHAT" icon={<MdMessage />} />
          <Button text="SUPPORT CHAT" icon={<IoIosCall />} />
        </div>
        <Button IsOutline={true} text="VIA EMAIL FORM" icon={<MdEmail />} />

        <form onSubmit={onSubmit}>
          <div className={styles.form_container}>
            <label htmlFor="name">Name</label>
            <input type="text"></input>
          </div>
          <div className={styles.form_container}>
            <label htmlFor="name">E-mail</label>
            <input type="email"></input>
          </div>
          <div className={styles.form_container}>
            <label htmlFor="name">Text</label>
            <textarea type="text" rows="8"></textarea>
          </div>
          <div
            style={{
              display: "flex",
              justifyContent: "end",
            }}
          >
            <Button text="SUBMIT BUTTON" />
          </div>
        </form>
      </div>
      <div className={styles.contact_image}>
        <img src="images/Service 24_7-pana 1.svg" alt="sorry" />
      </div>
    </section>
  );
};

export default Contact;
