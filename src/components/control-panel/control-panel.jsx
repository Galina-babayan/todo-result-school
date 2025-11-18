
import styles from './control-panel.module.css';
import { Button } from '../button/button';
import { Search } from './components/search';
import { Sorting } from './components/sorting';

export const ControlPanel = ({onTodoAdd, onSearch, onSorting}) => {


	return(
		<div className={styles.controlPanel}>
			<Search onSearch={onSearch}/>
			<Sorting onSorting={onSorting}/>

			<Button onClick={onTodoAdd}>✚</Button>
			{/* <Button onClick={() => { console.log('ControlPanel -> onClick'); onTodoAdd(); }}>✚</Button> */}
		</div>
	);
};
