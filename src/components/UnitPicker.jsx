import styles from '../module_css/UnitPicker.module.css';

export const UnitPicker=({units,selected,onChange,label})=>{
    return (
        <div className={styles.wrapper}>
            {label && <label className={styles.label}>{label}</label>}
            <select className={styles.select}
                value={selected}
                onChange={(e)=>onChange(e.target.value)}>
                {units.map((unit)=>(
                    <option key={unit} value={unit}>
                        {unit}
                    </option>
                ))}
            </select>
        </div>
    );
};