import styles from '../module_css/ResultDisplay.module.css';

export const ResultDisplay=({result})=>{
    return (
        <div className={styles.resultBox}>
            <div className={styles.resultLabel}>Result</div>
            <div className={styles.resultValue}>{result || '--'}</div>
        </div>
    );
};