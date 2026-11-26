function ListeCouleurs() {
  const couleurs = ["Rouge", "Vert", "Bleu", "Jaune"];

  return (
    <ul>
      {couleurs.map((couleur) => (
        <li
          key={couleur}
          style={{ color: couleur.toLowerCase() }}
        >
          {couleur}
        </li>
      ))}
    </ul>
  );
}

export default ListeCouleurs;