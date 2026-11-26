import React from 'react';
import TodoItem from './TodoItem';

function TodoList({ taches, toggleTache, supprimerTache }) {
    return (
        <ul className="list-group mx-auto w-75">
            {taches.map((tache) => (
                <TodoItem
                    key={tache.id}
                    tache={tache}
                    toggleTache={toggleTache}
                    supprimerTache={supprimerTache}
                />
            ))}
        </ul>
    );
}

export default TodoList;