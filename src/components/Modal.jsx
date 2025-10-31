import styles from "./Modal.module.css";

function Modal({ message, onConfirm, onCancel }) {
  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <p>{message}</p>
        <div className={styles.buttons}>
          <button onClick={onConfirm} className={styles.confirmBtn}>confirm</button>
          <button onClick={onCancel} className={styles.cancelBtn}>cancel</button>
        </div>
      </div>
    </div>
  );
}

export default Modal;
