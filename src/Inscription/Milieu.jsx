function Milieu() {
  const styles = {
    wrapper: {
      display: "flex",
      justifyContent: "center", // centre horizontalement
      alignItems: "center", // centre verticalement
      height: "100vh", // prend toute la hauteur de la fenêtre
      backgroundColor: "#f9f9fb",
      margin: 0,
      padding: 0,
    },
    formContainer: {
      background: "#ffffff",
      border: "1.8px solid #000000",
      borderRadius: "16px",
      padding: "40px 45px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
      width: "360px",
      textAlign: "center",
    },
    title: {
      marginBottom: "25px",
      fontSize: "22px",
      fontWeight: "600",
      color: "#111",
    },
    input: {
      width: "90%",
      padding: "13px 14px",
      marginBottom: "15px",
      borderRadius: "8px",
      border: "1px solid #dcdcdc",
      fontSize: "15px",
      outline: "none",
      backgroundColor: "#f5f5f5",
      transition: "border-color 0.2s ease",
    },
    button: {
      width: "100%",
      padding: "13px",
      backgroundColor: "#4EA3FF",
      border: "none",
      borderRadius: "25px",
      color: "white",
      fontSize: "16px",
      fontWeight: "500",
      cursor: "pointer",
      transition: "background-color 0.3s ease",
      marginTop: "20px",
    },
    loginLink: {
      textAlign: "center",
      marginTop: "18px",
      fontSize: "14px",
      color: "#222",
    },
    link: {
      color: "#6a4eff",
      textDecoration: "none",
      fontWeight: "500",
    },
  };

  // gestion hover dynamiques
  const handleFocus = (e) => (e.target.style.borderColor = "#4EA3FF");
  const handleBlur = (e) => (e.target.style.borderColor = "#dcdcdc");
  const handleHover = (e) => (e.target.style.backgroundColor = "#3793f5");
  const handleLeave = (e) => (e.target.style.backgroundColor = "#4EA3FF");
  const handleLinkHover = (e) => (e.target.style.textDecoration = "underline");
  const handleLinkLeave = (e) => (e.target.style.textDecoration = "none");

  return (
    <div style={styles.wrapper}>
      <div style={styles.formContainer}>
        <form>
          <h2 style={styles.title}>Créer un compte</h2>

          <input
            type="text"
            placeholder="Nom"
            required
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <input
            type="text"
            placeholder="Prénom"
            required
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <input
            type="email"
            placeholder="Email"
            required
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <input
            type="password"
            placeholder="Mot de passe"
            required
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <input
            type="password"
            placeholder="Confirmation Mot de passe"
            required
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />

          <button
            type="submit"
            style={styles.button}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            S’inscrire
          </button>

          <p style={styles.loginLink}>
            Vous avez déjà un compte ?{" "}
            <a
              href="../Connexion/Page.jsx" // 🔹 ton vrai chemin ici
              style={styles.link}
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
            >
              Se connecter
            </a>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Milieu;

