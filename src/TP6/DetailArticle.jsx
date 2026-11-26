
import React from 'react';
import { useParams, Link } from 'react-router-dom';

function DetailArticle({ articles }) {

    const { id } = useParams();

    const article = articles.find(
        (a) => a.id === Number(id)
    );

    if (!article) {
        return <h2>Article introuvable</h2>;
    }

    return (
        <div>
            <h2>🔍 Détail de l'article</h2>

            <p><b>ID :</b> {article.id}</p>
            <p><b>Nom :</b> {article.nom}</p>
            <p><b>Prix :</b> {article.prix} DH</p>
            <p><b>Catégorie :</b> {article.categorie}</p>
            <p><b>Description :</b> {article.description}</p>

            <Link to="/liste">Retour à la liste</Link>
        </div>
    );
}

export default DetailArticle;
