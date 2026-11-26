
import { useState } from "react";

function Etudiant({ code, nom, prenom, note1, note2, note3 }) {
    const [moyenne, setMoyenne] = useState(null);
    const [isButtonDisabled, setIsButtonDisabled] = useState(false);

    const calculerMoyenne = () => {
        const resultat = (note1 + note2 + note3) / 3;

        setMoyenne(resultat.toFixed(2));
        setIsButtonDisabled(true);
    };

    return (
        <div className="etudiant">
            <h3>{prenom} {nom}</h3>

            <p>Code : {code}</p>
            <p>Note 1 : {note1}</p>
            <p>Note 2 : {note2}</p>
            <p>Note 3 : {note3}</p>

            {moyenne === null ? (
                <p>Cliquez pour calculer la moyenne</p>
            ) : (
                <p>Moyenne : {moyenne}</p>
            )}

            <button
                onClick={calculerMoyenne}
                disabled={isButtonDisabled}
            >
                {isButtonDisabled
                    ? "Moyenne Calculée"
                    : "Calculer la moyenne"}
            </button>
        </div>
    );
}

export default Etudiant;
