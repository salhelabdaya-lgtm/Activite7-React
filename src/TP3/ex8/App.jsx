import { Component } from "react";
import { projetsInfo } from "./data";
import ListeProjets from "./ListeProjets";
import "./App.css";

class App extends Component {
    render() {
        const {entreprise, responsable:{nom,email}, listeProjets} = projetsInfo;

        return (
            <div className="container">
                <h1>{entreprise}</h1>

                <h2>Responsable</h2>
                <p>Nom : {nom}</p>
                <p>Email : {email}</p>

                <ListeProjets listeProjets={listeProjets} />
            </div>
        );
    }
}

export default App;
