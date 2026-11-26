import React, { useState, useEffect } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';

import TodoForm from './TodoForm';
import TodoList from './TodoList';

function App() {
    const [taches, setTaches] = useState(() => {
        return JSON.parse(localStorage.getItem('taches')) || [];
    });

    useEffect(() => {
        localStorage.setItem('taches', JSON.stringify(taches));
    }, [taches]);

    const ajouterTache = (title) => {
        const nouvelleTache = {
            id: Date.now(),
            title: title,
            done: false
        };

        setTaches([...taches, nouvelleTache]);
    };

    const toggleTache = (id) => {
        setTaches(taches.map((tache) =>
            tache.id === id
                ? { ...tache, done: !tache.done }
                : tache
        ));
    };

    const supprimerTache = (id) => {
        setTaches(taches.filter((tache) => tache.id !== id));
    };

    return (
        <div className="container mt-4">
            <nav className="navbar navbar-dark bg-dark mb-4">
                <div className="container-fluid">
                    <span className="navbar-brand">TodoList</span>
                </div>
            </nav>

            <TodoForm ajouterTache={ajouterTache} />

            <TodoList
                taches={taches}
                toggleTache={toggleTache}
                supprimerTache={supprimerTache}
            />
        </div>
    );
}

export default App;