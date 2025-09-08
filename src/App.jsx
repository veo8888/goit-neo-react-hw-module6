import Header from './components/Header/Header';
import ContactForm from './components/ContactForm/ContactForm';
import SearchBox from './components/SearchBox/SearchBox';
import ContactList from './components/ContactList/ContactList';
import styles from './App.module.css';

export default function App() {
  return (
    <>
      <Header />
      <div className={styles.container}>
        <ContactForm />
        <hr />
        <SearchBox />
        <hr />
        <ContactList />
      </div>
    </>
  );
}
