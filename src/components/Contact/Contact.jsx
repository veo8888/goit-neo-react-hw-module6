import { FaUser, FaPhone, FaTrash } from 'react-icons/fa';
import { useDispatch } from 'react-redux';
import { deleteContact } from '../../redux/contactsSlice';
import styles from './Contact.module.css';

export default function Contact({ contact }) {
  const dispatch = useDispatch();
  const { id, name, number } = contact;

  return (
    <div className={styles.contact}>
      <p className={styles.userInfo}>
        <FaUser /> {name}
      </p>
      <p className={styles.userInfo}>
        <FaPhone /> {number}
      </p>
      <button
        className={styles.button}
        onClick={() => dispatch(deleteContact(id))}
      >
        <FaTrash /> Delete
      </button>
    </div>
  );
}
