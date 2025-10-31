import { useState } from "react";
import styles from "./ContactsList.module.css";

function ContactsList({
  contacts,
  deleteHandler,
  editHandler,
  copyPhone,
  groupDeleteMode,
  setGroupDeleteMode,
  selectedContacts,
  setSelectedContacts,
  deleteSelected,
}) {
  const [searchText, setSearchText] = useState("");

  const filteredContacts = contacts.filter(
    (contact) =>
      contact.name.toLowerCase().includes(searchText.toLowerCase()) ||
      contact.lastname.toLowerCase().includes(searchText.toLowerCase()) ||
      contact.email.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <>
      <div className={styles.feachers}>
        <h1 className={styles.title}>ContactsList</h1>
        {contacts.length > 0 && (
          <>
            <input
              type="text"
              placeholder="Search by name, lastname or email..."
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              className={styles.searchInput}
            />
            <button
              onClick={() => {
                setGroupDeleteMode(!groupDeleteMode);
                setSelectedContacts([]);
              }}
              className={styles.groupDeleteBtn}
            >
              {groupDeleteMode ? "cancel" : "remove"}
            </button>
          </>
        )}
      </div>
      <div className={styles.container}>
        {filteredContacts.length ? (
          <>
            <ul className={styles.contacts}>
              {filteredContacts.map((contact) => (
                <li className={styles.item} key={contact.id}>
                  {groupDeleteMode && (
                    <input
                      type="checkbox"
                      checked={selectedContacts.includes(contact.id)}
                      onChange={() => {
                        if (selectedContacts.includes(contact.id)) {
                          setSelectedContacts(
                            selectedContacts.filter((id) => id !== contact.id)
                          );
                        } else {
                          setSelectedContacts([
                            ...selectedContacts,
                            contact.id,
                          ]);
                        }
                      }}
                    />
                  )}

                  <p>
                    <span>👤</span> {contact.name} {contact.lastname}
                  </p>
                  <p>
                    <span>📞</span> {contact.phone}
                  </p>
                  <p>
                    <span>🌐</span> {contact.email}
                  </p>
                  <button
                    onClick={() => copyPhone(contact.name, contact.phone)}
                  >
                    📋
                  </button>
                  <button onClick={() => editHandler(contact)}>✏️</button>
                  <button onClick={() => deleteHandler(contact.id)}>🗑️</button>
                </li>
              ))}
            </ul>
            {groupDeleteMode && selectedContacts.length > 0 && (
              <button
                onClick={deleteSelected}
                className={styles.confirmDeleteBtn}
              >
                
                remove {selectedContacts.length} contact
              </button>
            )}
          </>
        ) : (
          <p className={styles.message}>No Contacts yet!</p>
        )}
      </div>
    </>
  );
}

export default ContactsList;
