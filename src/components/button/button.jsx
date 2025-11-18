import styles from './button.module.css';

export const Button = ({children, onClick}) => {
	return(
		<button className={styles.button} onClick={onClick}>{children}</button>
		// <button className={styles.button} onClick={(e) => { console.log('Button clicked'); onClick?.(e); }}>
		// 	{children}
		// </button>
	);
};


