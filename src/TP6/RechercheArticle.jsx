
import React from 'react';

function RechercheArticle({ recherche, setRecherche }) {

    return (
        <div>
            <h3>Rechercher un article</h3>

            <input
                type="text"
                placeholder="Rechercher par catégorie..."
                value={recherche}
                onChange={(e) => setRecherche(e.target.value)}
            />
        </div>
    );
}

export default RechercheArticle;
