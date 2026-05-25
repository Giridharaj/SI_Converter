import styles from '../module_css/ConverterInput.module.css';
import { useId } from 'react';

export const ConverterInput=({value,onChange,error,onKeyPress})=>{
    const input_Id=useId();
    return(
        <div className={styles.wrapper}>
            <label htmlFor={input_Id}
                ClassName={styles.label}
            >
                Temperature Input : 
            </label>
            <div className={styles.inputWrapper}>
                <span className={styles.icon}>🌡️</span>
                <input
                    id={input_Id}
                    type='text'
                    inputMode='decimal'
                    value={value}
                    onChange={(e)=>onChange(e.target.value)}
                    onKeyPress={onKeyPress}
                    placeholder='Enter Value.....'
                    className={`${styles.input} ${error? styles.errorInput:''}`}
                    aria-invalid={!!error}
                    aria-describedby={error?`${input_Id}-error`:undefined}
                    autoComplete='off'
                />
                {value && (
                    <button type='button' 
                    className={styles.clearButton} 
                    onClick={()=>onChange('')} 
                    aria-label='Clear input'>
                        ×</button>
                )}
            </div>      
            <small className={styles.helper}>
                Enter temperature value
            </small>
            {error && (
                <span
                    id={`${input_Id}-error`}
                    className={styles.errorText}
                    role='alert'
                >
                    {error}
                </span>
            )}

        </div>
        // <div className={styles.inputContainer}>
        //     <label>Give your Input : 
        //         <input 
        //         type='number'
        //         value={value}
        //         onChange={(e)=>onChange(e.target.value)}
        //         onKeyPress={onKeyPress}
        //         placeholder='Enter Value.....'
        //         className={error? styles.errorInput:''}
        //         aria-invalid={!!error}
        //     />
        //     </label>
            
        //     {error && <span className={styles.errorText} role='alert'>{error}</span>}
        // </div>
    );
};