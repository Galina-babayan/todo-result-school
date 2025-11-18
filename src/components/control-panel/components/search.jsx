import { useRef, useState } from "react";
import { Button } from "../../button/button";
import styles from './search.module.css';
import { debounce } from "../../../utils/debounce";

export const Search = ({onSearch}) => {
	const [value, setValue] = useState('');

	const debouncedOnSearch = useRef(debounce(onSearch, 1500)).current;



	const onChange = ({target}) => {
		setValue(target.value);
		debouncedOnSearch(target.value);
	}

	const onSubmit = (event) => {
		event.preventDefault();
		onSearch(value);
	};
	return (
		<form className={styles.search} onSubmit={onSubmit}>
			<input className={styles.input} type='text' value={value} onChange={onChange}
				placeholder='Поиск...'
			/>
			<Button type='submit'>Serch</Button>
		</form>
	)
}
