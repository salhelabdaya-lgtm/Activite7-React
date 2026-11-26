import { Component } from "react";
import ProjetCard from "./ProjetCard";

class ListeProjets extends Component {
    render() {
        const { listeProjets } = this.props;

        const budgetTotal = listeProjets.reduce(
            (acc, projet) => acc + projet.budget,
            0
        );

        const nbMembres = listeProjets.reduce(
            (acc, projet) => acc + projet.equipe.length,
            0
        );

        return (
            <div className="container">
                <h2>Liste des projets</h2>

                <div className="listeProjets">
                    {listeProjets.map(projet => (
                        <ProjetCard
                            key={projet.code}
                            code={projet.code}
                            titre={projet.titre}
                            budget={projet.budget}
                            equipe={projet.equipe}
                        />
                    ))}
                </div>

                <div className="statistiques">
                    <p>Budget total : {budgetTotal} DH</p>
                    <p>Nombre total de membres : {nbMembres}</p>
                </div>
            </div>
        );
    }
}

export default ListeProjets;