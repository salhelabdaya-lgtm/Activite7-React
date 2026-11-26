function Connexion() {
  const estConnecte = true;

  return (
    <p
      style={{
        color: estConnecte ? "green" : "gray"
      }}>
        
      {estConnecte
        ? "Bienvenue, utilisateur !"
        : "Veuillez vous connecter pour accéder au contenu."}
    </p>
  );
}

export default Connexion;