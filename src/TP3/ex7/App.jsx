import {coursInfo} from "./data";
import ListeCours from "./ListeCours";
import "./App.css";

function App() {
    const {nomCentre,responsable:{nom,email},listeCours} = coursInfo;

    return (
        <div className="container">
            <h1>{nomCentre}</h1>

            <h2>Responsable</h2>
            <p>Nom : {nom}</p>
            <p>Email : {email}</p>

            <ListeCours listeCours={listeCours} />
        </div>
    );
}

export default App;