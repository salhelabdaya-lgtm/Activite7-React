import React,{ useState } from 'react'

function FormulaireAjout({ onAddProduct }) {
  const [nom, setNom] = useState("");
  const [categorie, setCategorie] = useState("Fruit");
  const [prix, setPrix] = useState("");
  const [quantite, setQuantite] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const nouveauProduit = {
      id: Date.now(),
      nom: nom,
      categorie: categorie,
      prix: Number(prix),
      quantite: Number(quantite)
    };
    

    onAddProduct(nouveauProduit);

    setNom("");
    setCategorie("Fruit");
    setPrix("");
    setQuantite("");
  }

  return (
    <div className="formulaire">
      <h2>Ajouter un produit</h2>

      <form onSubmit={handleSubmit}>
        <label>Nom du produit :</label>
        <input
          type="text"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />

        <label>Catégorie :</label>
        <select
          value={categorie}
          onChange={(e) => setCategorie(e.target.value)}
        >
          <option value="Fruit">Fruit</option>
          <option value="Légume">Légume</option>
          <option value="Laitier">Laitier</option>
          <option value="Épicerie">Épicerie</option>
          <option value="Boisson">Boisson</option>
        </select>

        <label>Prix :</label>
        <input
          type="number"
          value={prix}
          onChange={(e) => setPrix(e.target.value)}
          required
        />

        <label>Quantité :</label>
        <input
          type="number"
          value={quantite}
          onChange={(e) => setQuantite(e.target.value)}
          required
        />

        <button type="submit">Ajouter</button>
      </form>
    </div>
  );
}

export default FormulaireAjout;

