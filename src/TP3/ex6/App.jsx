import { groupeInfo } from "./data";
import TableEtudiants from "./TableEtudiants";
import "./App.css";

function App() {
    const { nomGroupe, filiere, responsable:{nom,module,email}, listeEtudiants } = groupeInfo;

    return (
        <div className="container">
            <h1>{nomGroupe}</h1>
            <p>Filière : {filiere}</p>

            <h2>Responsable</h2>
            <p>Nom : {nom}</p>
            <p>Module : {module}</p>
            <p>Email : {email}</p>

            <TableEtudiants liste={listeEtudiants} />
        </div>
    );
}

export default App;