import { useState } from "react";
import { Button } from "../../button/button";
import styles from './sorting.module.css';

export const Sorting = ({onSorting}) => {
	const [isEnabled, setIsEnabled] = useState(false);

	const onChange = ({target}) => {
		setIsEnabled(target.checked);
		onSorting(target.checked);
	}

	return (
		<Button className={styles.sortingButton}>
			<input className={styles.checkbox} type='checkbox' checked={isEnabled} onChange={onChange} id="sorting-button"/>
			<label className={styles.label} htmlFor="sorting-button">A&darr;</label>
		</Button>
	);
}
