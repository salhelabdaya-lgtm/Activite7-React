
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';

function SupprimerArticle({ supprimerArticle }) {

    const { id } = useParams();
    const navigate = useNavigate();

    function supprimer() {
        supprimerArticle(Number(id));
        navigate('/');
    }

    return (
        <div>
            

            <p>Voulez-vous supprimer cet article ?</p>

            <button onClick={supprimer}>
                Confirmer la suppression
            </button>

            <button onClick={() => navigate('/liste')}>
                Annuler
            </button>
        </div>
    );
}

export default SupprimerArticle;
