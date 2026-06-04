import styles from "./Contact.module.css";
import Button from "../Button/Button";
import { MdMessage } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { IoMail } from "react-icons/io5";
import { useState } from "react";

const ContactForm = () => {
  const [name,setName]  = useState("")
  const [email,setEmail]  = useState("")
  const [text,setText]  = useState("")


  //  let name;
  //  let email;
  //  let text;

  const onSubmit=(event)=>{
    event.preventDefault();
      
      setName(event.target.elements[0].value)
       setEmail(event.target.elements[1].value)
        setText(event.target.elements[2].value)
     

    console.log(event.target.elements[0].value);
    console.log(event.target.elements[1].value);
    console.log(event.target.elements[2].value);
  }



  return (
    <section className={`${styles.container} container`}>
      <div className={styles.contact_form}>
        <div className={styles.topBtn}>
          <Button
            text="VIA SUPPORT CHAT"
            icon={<MdMessage fontSize="24px" />}
          />
          <Button 
          
          
          text="VIA CALL" icon={<IoCall fontSize="24px" />} />
        </div>
        <Button
          isOutline={true}
          text="VIA EMAIL FORM"
          icon={<IoCall fontSize="24px" />}
        />
        <form
         onSubmit={onSubmit}
        >
          <div className={styles.formControl}>
            <label htmlFor="name">Name</label>
            <input type="text" name="name" />
          </div>
          <div className={styles.formControl}>
            <label htmlFor="email">Email</label>
            <input type="email" name="email" />
          </div>
          <div className={styles.formControl}>
            <label htmlFor="text">Text</label>
            <textarea name="text" rows="8"></textarea>
          </div>
          <div style={{ display: "flex", justifyContent: "end" }}>
            <Button text="SUBMIT BUTTON" />
          </div>
          <div className={styles.outputSection}>
            {name + ' ' + email + ' ' + text}
          </div>
        </form>
      </div>
      <div className={styles.contactImage}>
        <img src="/images/Service 24_7-pana 1.svg" alt="" />
      </div>
    </section>
  );
};

export default ContactForm;
