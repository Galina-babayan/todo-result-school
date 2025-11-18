import { useEffect, useState } from 'react';
import styles from './index.module.css';
import { Todo } from './components/todo/todo.jsx';
import { ControlPanel } from './components/control-panel/control-panel.jsx';
import { createTodo, readTodos, updateTodo, deleteTodo } from './api/api.jsx';
import { findTodo } from './utils/find-todo.jsx';
import { setTodoInTodos } from './utils/set-todo-in-todos.jsx';
import { removeTodo } from './utils/remove-todo-in-todos.jsx';
import { addTodoInTodos } from './utils/add-todo-in-todos.jsx';
import { NEW_TODO_ID } from './constants/new-todo-id.jsx';


export const App = () => {
	const [todos, setTodos] = useState([]);
	const [searchPhrase, setSearchPhrase] = useState('');
	const [isAlphabetSorting, setIsAlphabetSorting] = useState(false);

	const onTodoAdd = () => {
		console.log('djgjhj');
		setTodos(addTodoInTodos(todos));
	};


	const onTodoRemove = (id) => {
		deleteTodo(id).then(() => {
			setTodos(removeTodo(todos, id));
		});
	};

	const onTodoSave = (todoId) => {
		const {title, completed} = findTodo(todos, todoId) || {};

		if (todoId === NEW_TODO_ID) {
			createTodo({title, completed}).then((todo) => {

				let updatedTodos = setTodoInTodos(todos, {id: NEW_TODO_ID, isEditing: false});

				updatedTodos = removeTodo(updatedTodos, NEW_TODO_ID);
				updatedTodos = addTodoInTodos(updatedTodos, todo);

				setTodos(updatedTodos);
			});

		} else {
			updateTodo({id: todoId, title}).then(() => {
				setTodos(setTodoInTodos(todos, {id: todoId, isEditing: false}));
			});
		}

	};

	const onTodoEdit = (id) => {
		setTodos(setTodoInTodos(todos, {id, isEditing: true}));
	};

	const onTodoTitleChange = (id, newTitle) => {
		setTodos(setTodoInTodos(todos, {id, title: newTitle}));
	};

	const onTodoCompletedChange = (id, newCompleted) => {

		updateTodo({id, completed: newCompleted}).then(() => {
			setTodos(setTodoInTodos(todos, {id, completed: newCompleted}));
		});


	};

	useEffect(() => {
		readTodos(searchPhrase, isAlphabetSorting)
			.then((loadedTotos) => setTodos(loadedTotos));
	}, [searchPhrase, isAlphabetSorting]);



	return(
			<div className={styles.app}>
				<ControlPanel onTodoAdd={onTodoAdd} onSearch={setSearchPhrase} onSorting={setIsAlphabetSorting}/>
				<div>
					{todos.map(({id, title, completed, isEditing = false}) =>
						<Todo
							key={id}
							id={id}
							title={title}
							completed={completed}
							isEditing={isEditing}
							onTitleChange = {(newTitle) => onTodoTitleChange(id, newTitle)}
							onCompletedChange = {(newCompleted) => onTodoCompletedChange(id, newCompleted)}
							onSave={() => onTodoSave(id)}
							onRemove={() => onTodoRemove(id)}
							onEdit={() => onTodoEdit(id)}
							/>
					)}
				</div>
			</div>
	)


};
