import React, { useState } from 'react';

function TodoForm({ ajouterTache }) {
    const [title, setTitle] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (title.trim() === '') {
            alert('Veuillez saisir une tâche');
            return;
        }

        ajouterTache(title);
        setTitle('');
    };

    return (
        <form onSubmit={handleSubmit} className="d-flex justify-content-center gap-2 mb-4">
            <input
                type="text"
                className="form-control w-50"
                placeholder="Task Title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button type="submit" className="btn btn-primary">
                Add
            </button>
        </form>
    );
}

export default TodoForm;