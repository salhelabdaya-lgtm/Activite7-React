import { Component } from "react";

class MembreEquipe extends Component {
    render() {
        const {nom,role} = this.props;

        return (
            <li>
                {nom} - {role}
            </li>
        );
    }
}

export default MembreEquipe;