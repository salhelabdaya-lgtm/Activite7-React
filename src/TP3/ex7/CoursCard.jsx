import EtudiantLi from "./EtudiantLi";

function CoursCard(props) {
    const { code, titre, duree, etudiantsInscrits }=props
    const classe =
        etudiantsInscrits.length > 2 ? "complet" : "disponible";

    return (
        <div className={`carteCours ${classe}`}>
            <h3>{code} - {titre}</h3>

            <p>Durée : {duree} heures</p>

            <h4>Étudiants inscrits :</h4>

            {etudiantsInscrits.length > 0 ? (
                <ul>
                    {etudiantsInscrits.map((e, index) => (
                        <EtudiantLi key={index} nom={e.nom} email={e.email}/>
                    ))}
                </ul>
            ) : (
                <p>Aucun étudiant inscrit</p>
            )}
        </div>
    );
}

export default CoursCard;