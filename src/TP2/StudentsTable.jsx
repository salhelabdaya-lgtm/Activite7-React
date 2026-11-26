import "./StudentsTable.css";

function StudentsTable() {

    const students = [
        { id: 1, nom: "Ali", filiere: "Développement Digital", note: 15 },
        { id: 2, nom: "Sara", filiere: "Gestion", note: 9 },
        { id: 3, nom: "Omar", filiere: "Développement Digital", note: 8 },
        { id: 4, nom: "Lina", filiere: "Droit", note: 17 }
    ];

    const Somme = (
        students.reduce((acc, student) => acc + student.note, 0));
     const moyenngenerale =  Somme/ students.length.toFixed(2)
    return (
        <div>
            <h2>Liste des étudiants</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nom</th>
                        <th>Filière</th>
                        <th>Note</th>
                        <th>Résultat</th>
                        <th>Mention</th>
                        <th>Observation</th>
                    </tr>
                </thead>

                <tbody>
                    {students.map((student) => (
                        <tr key={student.id}>

                            <td>{student.id}</td>
                            <td>{student.nom}</td>
                            <td>{student.filiere}</td>
                            <td>{student.note}</td>

                            <td className={student.note >= 10 ? "admis" : "ajourne"}>
                                {student.note >= 10 ? "Admis" : "Ajourné"}
                            </td>

                            <td>
                                {student.note >= 16
                                    ? "Très bien"
                                    : student.note >= 14
                                    ? "Bien"
                                    : student.note >= 10
                                    ? "Passable"
                                    : "Insuffisant"
                                }
                            </td>

                            <td>
                                {student.note < 10 && "À améliorer" }
                            </td>

                        </tr>
                    ))}
                </tbody>

                <tfoot>
                    <tr>
                        <td colSpan="3">Moyenne générale</td>
                        <td>{moyenngenerale}</td>
                        <td colSpan="3"></td>
                    </tr>
                </tfoot>
            </table>

            <p>
                Nombre total d'étudiants : {students.length}
            </p>
        </div>
    );
}

export default StudentsTable;