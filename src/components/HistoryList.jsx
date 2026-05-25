import styles from '../module_css/HistoryList.module.css';

export const HistoryList=({history})=>{
    return (
        <div className={styles.historyContainer}>
            {history.length === 0 ? (
                <div className={styles.empty}>No recent conversions</div>
            ) : (
                history.map((item,index)=>(
                    <div key={index} className={styles.historyItem}>
                        {item}
                    </div>
                ))
            )}
        </div>
    );
}
