import "./ProductCard.css";
function ProductCard() {
    const prix = 250;

    return (
        <div className="card">

            <img src="./logo192.png" />
            <h2 style={{ color: "green", fontSize: "24px" }}>
                Ordinateur portable
            </h2>
            <p>
                Un ordinateur portable performant pour les études et le travail.
            </p>
            <p>Prix : {prix} DH</p>
            <p>Prix TTC : {(prix * 1.2).toFixed(2)} DH</p>
            <p>{prix > 200 ? "Premium" : "Standard"}</p>
            <p>{"Bonjour".toUpperCase()}</p>
            <button>Ajouter au panier</button>

        </div>
    );
}

export default ProductCard;