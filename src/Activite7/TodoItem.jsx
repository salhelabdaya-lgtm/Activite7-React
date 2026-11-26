import React from 'react';

function TodoItem({ tache, toggleTache, supprimerTache }) {
    return (
        <li className={`list-group-item d-flex justify-content-between align-items-center ${
            tache.done ? 'list-group-item-success' : 'list-group-item-warning'
        }`}>
            <span>{tache.title}</span>

            <div>
                <button
                    className="btn btn-primary btn-sm me-2"
                    onClick={() => toggleTache(tache.id)}
                >
                    {tache.done ? 'Undo' : 'Done'}
                </button>

                <button
                    className="btn btn-danger btn-sm"
                    onClick={() => supprimerTache(tache.id)}
                >
                    X
                </button>
            </div>
        </li>
    );
}

export default TodoItem;