import styles from './AppFallback.module.css';

export function AppFallback({ error }: { error?: Error | null }) {
    if (error) {
        return (
            <div className={styles.container}>
                <div className={styles.error}>
                    <p role="alert">Could not load the album app.</p>
                    <button type="button" onClick={() => window.location.reload()}>
                        Reload page
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container} role="status">
            <span className={styles.visuallyHidden}>Loading albums…</span>
            <span className={styles.spinner} aria-hidden="true" />
        </div>
    );
}
