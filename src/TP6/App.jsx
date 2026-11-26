
import React, { useState } from 'react';
import {
    BrowserRouter,
    Routes,
    Route
} from 'react-router-dom';

import Navigation from './Navigation';
import Home from './Home';
import AjouterArticle from './AjouterArticle';
import ListeArticles from './ListeArticles';
import DetailArticle from './DetailArticle';
import SupprimerArticle from './SupprimerArticle';
import ModifierArticle from './ModifierArticle';
import './App.css'

function App() {

    const [articles, setArticles] = useState([
        {
            id: 1,
            nom: 'Ordinateur portable',
            prix: 7500,
            categorie: 'Informatique',
            description: 'Ordinateur performant pour étudiants et professionnels.'
        },
        {
            id: 2,
            nom: 'Clavier',
            prix: 150,
            categorie: 'Informatique',
            description: 'Clavier pour ordinateur.'
        },
        {
            id: 3,
            nom: 'Imprimante',
            prix: 1200,
            categorie: 'Bureautique',
            description: 'Imprimante de bonne qualité.'
        }
    ]);

    // Ajouter un article
    function ajouterArticle(article) {
        setArticles([...articles, article]);
    }

    // Supprimer un article
    function supprimerArticle(id) {
        setArticles(articles.filter((a) => a.id !== id));
    }

    // Modifier un article
    function modifierArticle(articleModifie) {
        setArticles(
            articles.map((a) =>
                a.id === articleModifie.id ? articleModifie : a
            )
        );
    }

    return (
        <BrowserRouter>

            <Navigation />

            <Routes>

                <Route path="/" element={<Home />} />

                <Route
                    path="/ajouter"
                    element={
                        <AjouterArticle
                            ajouterArticle={ajouterArticle}
                        />
                    }
                />

                <Route
                    path="/liste"
                    element={
                        <ListeArticles articles={articles} />
                    }
                />

                <Route
                    path="/article/:id"
                    element={
                        <DetailArticle articles={articles} />
                    }
                />

                <Route
                    path="/supprimer/:id"
                    element={
                        <SupprimerArticle
                            supprimerArticle={supprimerArticle}
                        />
                    }
                />

                <Route
                    path="/modifier/:id"
                    element={
                        <ModifierArticle
                            articles={articles}
                            modifierArticle={modifierArticle}
                        />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;
