import styles from './Preloader.module.css';

export const Preloader = () => (
    <div className={styles.container} role="status">
        <span className={styles.visuallyHidden}>Loading albums…</span>
        <span className={styles.spinner} aria-hidden="true" />
    </div>
);
