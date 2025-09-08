import clsx from 'clsx';
import styles from './Header.module.css';

export default function Header({ theme }) {
  return (
    <header
      className={clsx(
        styles.header,
        theme === 'dark' ? styles.dark : styles.light
      )}
    >
      <div className={styles.container}>
        <nav>
          <a className={styles.titlePhon} href="#">
            Phonebook
          </a>
        </nav>
      </div>
    </header>
  );
}
