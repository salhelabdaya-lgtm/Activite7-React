
import data from "./data";
import Etudiants from "./Etudiants";
import "./style.css";

function App() {
    return (
        <div className="app">
            <h1>Application de Gestion des Étudiants</h1>

            <Etudiants data={data} />
        </div>
    );
}

export default App;
