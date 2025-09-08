import { Formik, Form, Field, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useDispatch, useSelector } from 'react-redux';
import { addContact } from '../../redux/contactsSlice';
import { selectContacts } from '../../redux/store';
import styles from './ContactForm.module.css';

const ContactSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, 'Must be at least 3 characters')
    .max(50, 'Must be at most 50 characters')
    .required('Required'),
  number: Yup.string()
    .min(3, 'Must be at least 3 characters')
    .max(50, 'Must be at most 50 characters')
    .required('Required'),
});

const normalizeName = str => str.trim().replace(/\s+/g, ' ').toLowerCase();

export default function ContactForm() {
  const dispatch = useDispatch();
  const existingContacts = useSelector(selectContacts);

  const handleSubmit = (values, { resetForm, setStatus }) => {
    const { name, number } = values;

    const isDuplicate = existingContacts.some(
      c => normalizeName(c.name) === normalizeName(name)
    );

    if (isDuplicate) {
      setStatus('This name already exists');
      return;
    }

    dispatch(
      addContact({
        name: name.trim().replace(/\s+/g, ' '),
        number: number.trim(),
      })
    );

    resetForm();
    setStatus(null);
  };

  return (
    <Formik
      initialValues={{ name: '', number: '' }}
      validationSchema={ContactSchema}
      onSubmit={handleSubmit}
    >
      {({ status }) => (
        <Form className={styles.form}>
          <label className={styles.label}>
            Name
            <Field className={styles.input} type="text" name="name" />
            <ErrorMessage
              className={styles.error}
              component="div"
              name="name"
            />
          </label>

          <label className={styles.label}>
            Number
            <Field className={styles.input} type="text" name="number" />
            <ErrorMessage
              className={styles.error}
              component="div"
              name="number"
            />
          </label>

          {status && <div className={styles.error}>{status}</div>}

          <button type="submit" className={styles.button}>
            Add contact
          </button>
        </Form>
      )}
    </Formik>
  );
}
