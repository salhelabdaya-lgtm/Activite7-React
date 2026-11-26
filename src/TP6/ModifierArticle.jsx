
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function ModifierArticle({ articles, modifierArticle }) {

    const { id } = useParams();
    const navigate = useNavigate();

    const article = articles.find(
        (a) => a.id === Number(id)
    );

    const [nom, setNom] = useState(article ? article.nom : '');
    const [prix, setPrix] = useState(article ? article.prix : '');
    const [categorie, setCategorie] = useState(
        article ? article.categorie : 'Informatique'
    );
    const [description, setDescription] = useState(
        article ? article.description : ''
    );

    if (!article) {
        return <h2>Article introuvable</h2>;
    }

    function modifier(e) {
        e.preventDefault();

        const articleModifie = {
            id: article.id,
            nom: nom,
            prix: prix,
            categorie: categorie,
            description: description
        };

        modifierArticle(articleModifie);

        navigate('/liste');
    }

    return (
        <div>
            <h2>Modifier un article</h2>

            <form onSubmit={modifier}>

                <label>Nom :</label>
                <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                />

                <br />

                <label>Prix :</label>
                <input
                    type="number"
                    value={prix}
                    onChange={(e) => setPrix(e.target.value)}
                />

                <br />

                <label>Catégorie :</label>
                <select
                    value={categorie}
                    onChange={(e) => setCategorie(e.target.value)}
                >
                    <option>Informatique</option>
                    <option>Bureautique</option>
                    <option>Électronique</option>
                </select>

                <br />

                <label>Description :</label>
                <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />

                <br />

                <button type="submit">Enregistrer</button>

            </form>
        </div>
    );
}

export default ModifierArticle;
