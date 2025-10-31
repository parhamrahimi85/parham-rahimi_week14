import { useState } from "react";
import { useEffect } from "react";

import inputs from "../constants/inputs";
import { v4 } from "uuid";
import styles from "./Form.module.css";

function Form({
  showAlert,
  sendContacts,
  editingContact,
  setEditingContact,
  page,
  setPage,
}) {
  const [contact, setContact] = useState({
    id: "",
    name: "",
    lastname: "",
    email: "",
    phone: "",
  });

  const ChangeHandler = (event) => {
    const name = event.target.name;
    const value = event.target.value;

    setContact((contact) => ({ ...contact, [name]: value }));
  };

  useEffect(() => {
    if (editingContact) {
      setContact(editingContact);
    }
  }, [editingContact]);

  const validateContact = () => {
    if (
      !contact.name ||
      !contact.lastname ||
      !contact.email ||
      !contact.phone
    ) {
      showAlert("Please enter valid data!", "error");
      return false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact.email)) {
      showAlert("Invalid email address!", "error");
      return false;
    } else if (isNaN(contact.phone.trim())) {
      showAlert("Phone number must be numeric!", "error");
      return false;
    }
    return true;
  };

  const AddHandler = () => {
    if (!validateContact()) return;
    const finalContact = { ...contact, id: v4() };
    sendContacts((oldContacts) => [...oldContacts, finalContact]);
    setContact({
      name: "",
      lastname: "",
      email: "",
      phone: "",
    });
    showAlert("Contact added successfully!", "success");
    setPage("list");
  };

  const EditHandler = () => {
    if (!validateContact()) return;
    sendContacts((oldContacts) =>
      oldContacts.map((item) => (item.id === contact.id ? contact : item))
    );

    setContact({
      id: "",
      name: "",
      lastname: "",
      email: "",
      phone: "",
    });
    setEditingContact(null);
    showAlert("Contact updated successfully!", "success");
    setPage("list");
  };

  return (
    <>
      <h1 className={styles.title}>
        {editingContact ? "Edit Contact" : "Add Contact"}
      </h1>

      <div className={styles.container}>
        <div className={styles.form}>
          {inputs.map((input, index) => (
            <input
              key={index}
              type={input.type}
              name={input.name}
              placeholder={input.placeholder}
              value={contact[input.name]}
              onChange={ChangeHandler}
            />
          ))}

          <button onClick={editingContact ? EditHandler : AddHandler}>
            {editingContact ? "Update" : "Add"}
          </button>
        </div>
      </div>
    </>
  );
}

export default Form;
