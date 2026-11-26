
import React, { useState, useEffect } from "react";

function GestionArticles() {

    // Les états
    const [articles, setArticles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const [userId, setUserId] = useState("");
    const [detail, setDetail] = useState(null);

    const [form, setForm] = useState({
        userId: "",
        title: "",
        body: ""
    });

    const [articleModifie, setArticleModifie] = useState(null);

    // PARTIE A : GET - Afficher tous les articles
    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(response => {
                if (!response.ok) {
                    throw new Error("Erreur de chargement");
                }
                return response.json();
            })
            .then(data => {
                setArticles(data);
                setLoading(false);
            })
            .catch(err => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    // PARTIE B : GET - Détail d'un article
    const afficherDetail = (id) => {
        fetch(`https://jsonplaceholder.typicode.com/posts/${id}`)
            .then(response => response.json())
            .then(data => setDetail(data))
            .catch(err => console.log(err));
    };

    // PARTIE C : GET - Filtrer par utilisateur
    const filtrerArticles = (e) => {
        e.preventDefault();

        if (userId === "") {
            alert("Veuillez saisir un userId");
            return;
        }

        fetch(`https://jsonplaceholder.typicode.com/posts?userId=${userId}`)
            .then(response => response.json())
            .then(data => setArticles(data))
            .catch(err => console.log(err));
    };

    // Réinitialiser la liste
    const reinitialiser = () => {
        setUserId("");
        fetch("https://jsonplaceholder.typicode.com/posts")
            .then(response => response.json())
            .then(data => setArticles(data));
    };

    // PARTIE D : POST - Ajouter un article
    const ajouterArticle = (e) => {
        e.preventDefault();

        fetch("https://jsonplaceholder.typicode.com/posts", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(form)
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            alert("Article ajouté avec succès !");
            setArticles([...articles, data]);

            setForm({
                userId: "",
                title: "",
                body: ""
            });
        })
        .catch(err => console.log(err));
    };

    // PARTIE E : PUT - Modifier un article
    const modifierArticle = (e) => {
        e.preventDefault();

        fetch(`https://jsonplaceholder.typicode.com/posts/${articleModifie.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(articleModifie)
        })
        .then(response => response.json())
        .then(data => {
            console.log(data);
            alert("Article modifié avec succès !");

            setArticles(articles.map(a =>
                a.id === data.id ? data : a
            ));

            setArticleModifie(null);
        })
        .catch(err => console.log(err));
    };

    // PARTIE F : DELETE - Supprimer un article
    const supprimerArticle = (id) => {

        if (window.confirm("Voulez-vous supprimer cet article ?")) {

            fetch(`https://jsonplaceholder.typicode.com/posts/${id}`, {
                method: "DELETE"
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error("Erreur de suppression");
                }

                alert("Article supprimé avec succès !");
                setArticles(articles.filter(a => a.id !== id));
            })
            .catch(err => console.log(err));
        }
    };

    // Affichage du chargement
    if (loading) {
        return <h2>Chargement...</h2>;
    }

    // Affichage des erreurs
    if (error) {
        return <h2>Erreur : {error}</h2>;
    }

    return (
        <div>

            <h1>Gestion des articles</h1>

            {/* PARTIE C : Filtrage */}

            <h2>Filtrer par utilisateur</h2>

            <form onSubmit={filtrerArticles}>
                <input
                    type="number"
                    placeholder="User ID"
                    value={userId}
                    onChange={e => setUserId(e.target.value)}
                />

                <button type="submit">Rechercher</button>
                <button type="button" onClick={reinitialiser}>
                    Réinitialiser
                </button>
            </form>

            <hr />

            {/* PARTIE D : Ajouter */}

            <h2>Ajouter un article</h2>

            <form onSubmit={ajouterArticle}>

                <input
                    type="number"
                    placeholder="User ID"
                    value={form.userId}
                    onChange={e => setForm({...form, userId: Number(e.target.value)})}
                    required
                />

                <input
                    type="text"
                    placeholder="Titre"
                    value={form.title}
                    onChange={e => setForm({...form, title: e.target.value})}
                    required
                />

                <textarea
                    placeholder="Contenu"
                    value={form.body}
                    onChange={e => setForm({...form, body: e.target.value})}
                    required
                />

                <button type="submit">Ajouter</button>
            </form>

            <hr />

            {/* PARTIE E : Modifier */}

            {articleModifie && (
                <div>
                    <h2>Modifier un article</h2>

                    <form onSubmit={modifierArticle}>

                        <input
                            type="text"
                            value={articleModifie.title}
                            onChange={e => setArticleModifie({
                                ...articleModifie,
                                title: e.target.value
                            })}
                            required
                        />

                        <textarea
                            value={articleModifie.body}
                            onChange={e => setArticleModifie({
                                ...articleModifie,
                                body: e.target.value
                            })}
                            required
                        />

                        <button type="submit">Enregistrer</button>

                        <button
                            type="button"
                            onClick={() => setArticleModifie(null)}
                        >
                            Annuler
                        </button>

                    </form>
                </div>
            )}

            <hr />

            {/* PARTIE B : Détail */}

            {detail && (
                <div>
                    <h2>Détail de l'article</h2>
                    <p>ID : {detail.id}</p>
                    <h3>{detail.title}</h3>
                    <p>{detail.body}</p>

                    <button onClick={() => setDetail(null)}>
                        Fermer
                    </button>
                </div>
            )}

            <hr />

            {/* PARTIE A : Liste des articles */}

            <h2>Liste des articles</h2>

            {articles.map(article => (

                <div key={article.id}>

                    <h3>{article.id} - {article.title}</h3>

                    <p>{article.body}</p>

                    <button onClick={() => afficherDetail(article.id)}>
                        Détails
                    </button>

                    <button onClick={() => setArticleModifie(article)}>
                        Modifier
                    </button>

                    <button onClick={() => supprimerArticle(article.id)}>
                        Supprimer
                    </button>

                    <hr />

                </div>

            ))}

        </div>
    );
}

export default GestionArticles;
