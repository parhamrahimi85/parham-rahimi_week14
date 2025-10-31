import styles from "./sidebar.module.css";

function Sidebar({ page, setPage }) {
  return (
    <aside className={styles.sidebar}>
      <h2>Contacts Manager</h2>
      <div className={styles.menu_items}>
        <button
          className={page === "add" ? styles.active : ""}
          onClick={() => setPage("add")}
        >
          Add new contact
        </button>
        <button
          className={page === "list" ? styles.active : ""}
          onClick={() => setPage("list")}
        >
          Contact list
        </button>
      </div>
    </aside>
  );
}

export default Sidebar;
