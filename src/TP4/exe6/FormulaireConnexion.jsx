
import { useState } from "react";
import users from "./users";
import "./style.css";

function FormulaireConnexion() {
    const [nom, setNom] = useState("");
    const [motDePasse, setMotDePasse] = useState("");
    const [souvenir, setSouvenir] = useState(false);
    const [message, setMessage] = useState("");
    const [succes, setSucces] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!nom || !motDePasse) {
            setMessage("Veuillez remplir tous les champs !");
            setSucces(false);
            return;
        }

        if (motDePasse.length < 6) {
            setMessage("Le mot de passe doit contenir au moins 6 caractères !");
            setSucces(false);
            return;
        }

        const utilisateur = users.find(
            (u) => u.nom === nom && u.motDePasse === motDePasse
        );

        if (utilisateur) {
            setMessage(`Bienvenue, ${nom} !`);
            setSucces(true);

            if (souvenir) {
                setMessage(
                    `Bienvenue, ${nom} ! Vous serez connecté automatiquement la prochaine fois.`
                );
            }

            setNom("");
            setMotDePasse("");
            setSouvenir(false);
        } else {
            setMessage(
                "Erreur : Nom d’utilisateur ou mot de passe incorrect !"
            );
            setSucces(false);
        }
    };

    return (
        <div className="connexion">
            <h2>Formulaire de Connexion</h2>

            <form onSubmit={handleSubmit}>
                <input
                    type="text"
                    placeholder="Nom d'utilisateur"
                    value={nom}
                    onChange={(e) => setNom(e.target.value)}
                />
                <br /><br />

                <input
                    type="password"
                    placeholder="Mot de passe"
                    value={motDePasse}
                    onChange={(e) => setMotDePasse(e.target.value)}
                />
                <br /><br />

                <label>
                    <input
                        type="checkbox"
                        checked={souvenir}
                        onChange={(e) => setSouvenir(e.target.checked)}
                    />
                    Se souvenir de moi
                </label>

                <br /><br />

                <button type="submit">Connexion</button>
            </form>

            <p style={{ color: succes ? "green" : "red" }}>
                {message}
            </p>
        </div>
    );
}

export default FormulaireConnexion;
