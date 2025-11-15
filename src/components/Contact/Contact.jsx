import React from "react";
import style from "./Contact.module.css";

const Contact = () => {
  return (
    <div className={style.contactSection}>
      <h1 className={style.heading}>Contact</h1>
      <div className={style.container}>
        <form className={style.contactForm}>
          <input
            type="text"
            name="name"
            id="name"
            autoComplete="off"
            placeholder="name"
          />
          <br />
          <input
            type="email"
            name="email"
            id="email"
            autoComplete="off"
            placeholder="email"
          />
          <br />
          <input
            type="contact-number"
            name="contact-number"
            id="contact-number"
            autoComplete="off"
            placeholder="contact-number"
          />
          <br />
          <textarea
            name="msg"
            id={style.msg}
            placeholder="message"
            autoComplete="off"
          ></textarea>
          <br />
          <button type="submit" className={style.formSubmitBtn}>
            Contact
          </button>
          <br />
        </form>
        <div className={style.map}>
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d1210.0089299473302!2d84.02704361819075!3d21.866551455900368!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sin!4v1722519268005!5m2!1sen!2sin"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default Contact;
