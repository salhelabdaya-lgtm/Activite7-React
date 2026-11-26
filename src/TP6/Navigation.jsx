
import React from 'react';
import { Link } from 'react-router-dom';

function Navigation() {
    return (
        <nav>
            <Link to="/">Accueil</Link> {' | '}
            <Link to="/ajouter">Ajouter</Link> {' | '}
            <Link to="/liste">Liste</Link>
        </nav>
    );
}

export default Navigation;
