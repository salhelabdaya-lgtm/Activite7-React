
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AjouterArticle({ ajouterArticle }) {

    const [nom, setNom] = useState('');
    const [prix, setPrix] = useState('');
    const [categorie, setCategorie] = useState('Informatique');
    const [description, setDescription] = useState('');

    const navigate = useNavigate();

    function ajouter(e) {
        e.preventDefault();

        const article = {
            id: Date.now(),
            nom: nom,
            prix: prix,
            categorie: categorie,
            description: description
        };

        ajouterArticle(article);

        navigate('/liste');
    }

    return (
        <div>
            <h2>Ajouter un article</h2>

            <form onSubmit={ajouter}>

                <label>Nom :</label>
                <input
                    type="text"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                    required
                />

                <br />

                <label>Prix :</label>
                <input
                    type="number"
                    value={prix}
                    onChange={(e) => setPrix(e.target.value)}
                    required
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

                <button type="submit">Ajouter</button>

            </form>
        </div>
    );
}

export default AjouterArticle;
