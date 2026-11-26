import EtudiantRow from "./EtudiantRow";

function TableEtudiants(props) {
    const {liste} = props
    const effctif = liste.length
    const moyenneGenerale =
        liste.reduce((acc, etudiant) => acc + etudiant.moyenne, 0) / effctif;

    const nbAdmis = liste.filter(e => e.moyenne >= 10).length;

    const pourcentageReussite =
        (nbAdmis / effctif) * 100;

    return (
        <div className="table-container">
            <h2>Liste des étudiants</h2>

            <table>
                <thead>
                    <tr>
                        <th>Code</th>
                        <th>Nom</th>
                        <th>Moyenne</th>
                    </tr>
                </thead>

                <tbody>
                    {liste.map(etudiant => (
                        <EtudiantRow
                            key={etudiant.code}
                            code={etudiant.code}
                            nom={etudiant.nom}
                            moyenne={etudiant.moyenne}
                        />
                    ))}
                </tbody>
            </table>

            <p>Moyenne générale : {moyenneGenerale.toFixed(2)}</p>
            <p>Étudiants ayant la moyenne : {nbAdmis}</p>
            <p>Taux de réussite : {pourcentageReussite.toFixed(2)}%</p>
        </div>
    );
}

export default TableEtudiants;