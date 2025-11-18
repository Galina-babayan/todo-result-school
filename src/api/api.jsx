const HTTP_METHOD = {
	GET: 'GET',
	POST: 'POST',
	PATCH: 'PATCH',
	DELETE: 'DELETE',
};

const fetchServer = (method, {id, ...payload} = {}) => {
	let url = `http://localhost:3004/todos`;
	let options = {
		method,
		headers: {'Content-Type': 'application/json'},
	};

	if(method === HTTP_METHOD.GET){
		const {searchPhrase, isAlphabetSorting} = payload;
		const sortingParams = isAlphabetSorting ? '_sort=title&_order=asc' : '_sort=id&_order=asc';
		url += `?${sortingParams}&title_like=${searchPhrase}`;
	} else {
		if(method !== HTTP_METHOD.POST){
			url += `/${id}`;
		}

		if(method !== HTTP_METHOD.DELETE){
			options.body = JSON.stringify(payload);
		}
	}

	console.log(url, options);

	return fetch(url, options)
	.then((jsonData) => jsonData.json());
};

export const createTodo = (newTodo) => fetchServer('POST', newTodo);

export const readTodos = (searchPhrase = '', isAlphabetSorting = false) => fetchServer('GET', {searchPhrase, isAlphabetSorting});

export const updateTodo = (todoData) => {
	 return fetchServer('PATCH', todoData);
};

export const deleteTodo = (todoId) => fetchServer('DELETE', {id: todoId});
