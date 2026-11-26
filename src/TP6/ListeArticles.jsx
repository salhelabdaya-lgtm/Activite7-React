
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RechercheArticle from './RechercheArticle';

function ListeArticles({ articles }) {

    const [recherche, setRecherche] = useState('');

    const articlesFiltres = articles.filter((a) =>
        a.categorie.toLowerCase().includes(recherche.toLowerCase())
    );

    return (
        <div>
            <h2>Liste des articles</h2>

            <RechercheArticle
                recherche={recherche}
                setRecherche={setRecherche}
            />

            <table border="1" cellPadding="8">
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Prix</th>
                        <th>Catégorie</th>
                        <th>Détail</th>
                        <th>Modifier</th>
                        <th>Supprimer</th>
                    </tr>
                </thead>

                <tbody>
                    {articlesFiltres.map((a) => (
                        <tr key={a.id}>
                            <td>{a.id}</td>
                            <td>{a.nom}</td>
                            <td>{a.prix} DH</td>
                            <td>{a.categorie}</td>
                            <td>
                                <Link to={`/article/${a.id}`}>
                                    Voir détail
                                </Link>
                            </td>
                            <td>
                                <Link to={`/modifier/${a.id}`}>
                                    Modifier
                                </Link>
                            </td>
                            <td>
                                <Link to={`/supprimer/${a.id}`}>
                                    Supprimer
                                </Link>
                            </td>
                        </tr>
                    ))}

                    {articlesFiltres.length === 0 && (
                        <tr>
                            <td colSpan="7">Aucun article trouvé</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}

export default ListeArticles;
