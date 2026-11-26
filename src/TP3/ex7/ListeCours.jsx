import CoursCard from "./CoursCard";

function ListeCours(props) {
    const {listeCours} = props
    const nbCours = listeCours.length;

    const nbEtudiants = listeCours.reduce(
        (acc, cours) => acc + cours.etudiantsInscrits.length,
        0
    );

    return (
        <div className="container">
            <h2>Liste des cours</h2>

            <div className="listeCours">
                {listeCours.map(cours => (
                    <CoursCard
                        key={cours.code}
                        code={cours.code}
                        titre={cours.titre}
                        duree={cours.duree}
                        etudiantsInscrits={cours.etudiantsInscrits}
                    />
                ))}
            </div>

            <div className="statistiques">
                <p>Nombre total de cours : {nbCours}</p>
                <p>Nombre total d'inscriptions : {nbEtudiants}</p>
            </div>
        </div>
    );
}

export default ListeCours;