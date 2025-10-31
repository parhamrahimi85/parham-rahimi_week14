import { useState } from "react";

import styles from "./Content.module.css";
import Form from "./Form";
import ContactsList from "./ContactsList";
import Modal from "./Modal";

function Content({ page, setPage, showAlert }) {
  const [contacts, setContacts] = useState([]);
  const [editingContact, setEditingContact] = useState(null);

  const [groupDeleteMode, setGroupDeleteMode] = useState(false);
  const [selectedContacts, setSelectedContacts] = useState([]);

  const [modal, setModal] = useState({
    show: false,
    message: "",
    onConfirm: null,
  });

  const showModal = (message, onConfirm) => {
    setModal({ show: true, message, onConfirm });
  };

const deleteHandler = (id) => {
  showModal("Are you sure you want to delete this contact?", () => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
    setModal({ show: false, message: "", onConfirm: null });
    showAlert("Contact deleted successfully!", "error");
  });
};


  const deleteSelected = () => {
    setContacts(
      contacts.filter((contact) => !selectedContacts.includes(contact.id))
    );
    setSelectedContacts([]);
    setGroupDeleteMode(false);
    showAlert(`${selectedContacts.length} Contacts removed!`, "error");
  };

  const copyPhone = (name, phone) => {
    navigator.clipboard.writeText(`${name}: ${phone}`);
    showAlert("Contact copied successfully!", "success");
  };

  return (
    <>
      {modal.show && (
        <Modal
          message={modal.message}
          onConfirm={modal.onConfirm}
          onCancel={() =>
            setModal({ show: false, message: "", onConfirm: null })
          }
        />
      )}

      <main className={styles.content}>
        {page === "add" && (
          <Form
            showAlert={showAlert}
            sendContacts={setContacts}
            editingContact={editingContact}
            setEditingContact={setEditingContact}
            page={page}
            setPage={setPage}
          />
        )}
        {page === "list" && (
          <ContactsList
            contacts={contacts}
            deleteHandler={deleteHandler}
            copyPhone={copyPhone}
            editHandler={(contact) => {
              setEditingContact(contact);
              setPage("add");
            }}
            groupDeleteMode={groupDeleteMode}
            setGroupDeleteMode={setGroupDeleteMode}
            selectedContacts={selectedContacts}
            setSelectedContacts={setSelectedContacts}
            deleteSelected={deleteSelected}
          />
        )}
      </main>
    </>
  );
}

export default Content;
