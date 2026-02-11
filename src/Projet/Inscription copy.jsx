import { Link } from "react-router-dom";
import { useState, useRef, useEffect } from "react";

function Inscription() {
  // Champs du formulaire
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    confirmPassword: "",
    error: "",
    success: "",
  });

  

  // Afficher/Masquer le MDP
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const styles = {
    wrapper: {
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      height: "100vh",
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
    title: { marginBottom: "25px", fontSize: "22px", fontWeight: "600", color: "#111" },
    input: {
      width: "100%",
      padding: "13px 14px",
      marginBottom: "15px",
      borderRadius: "8px",
      border: "1px solid #dcdcdc",
      fontSize: "15px",
      outline: "none",
      backgroundColor: "#f5f5f5",
      transition: "border-color 0.2s ease",
      boxSizing: "border-box",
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
    loginLink: { textAlign: "center", marginTop: "18px", fontSize: "14px", color: "#222" },
    link: { color: "#6a4eff", textDecoration: "none", fontWeight: "500" },
    message: { marginTop: "10px", fontSize: "14px" },
  };


  const handleFocus = (e) => (e.target.style.borderColor = "#4EA3FF");
  const handleBlur = (e) => (e.target.style.borderColor = "#dcdcdc");
  const handleHover = (e) => (e.target.style.backgroundColor = "#3793f5");
  const handleLeave = (e) => (e.target.style.backgroundColor = "#4EA3FF");
  const handleLinkHover = (e) => (e.target.style.textDecoration = "underline");
  const handleLinkLeave = (e) => (e.target.style.textDecoration = "none");

  //changement des champs
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
      error: "",
      success: "",
    }));
    //Affichage dans la console en direct
     console.log("État actuel du formulaire :", {
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
  e.preventDefault();
  const { nom, prenom, email, password, confirmPassword } = formData;

  // Vérification si tous les champs sont remplis
  if (!nom || !prenom || !email || !password || !confirmPassword) {
    setFormData((prev) => ({ ...prev, error: "⚠️ Veuillez remplir tous les champs.", success: "" }));
    return;
  }

  // Vérification nom uniquement lettres et espaces
  const nameRegex = /^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/;
  if (!nameRegex.test(nom) || !nameRegex.test(prenom)) {
    setFormData((prev) => ({ ...prev, error: "⚠️ Nom et prénom doivent contenir uniquement des lettres.", success: "" }));
    return;
  }

  // Vérification email valide
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    setFormData((prev) => ({ ...prev, error: "⚠️ Veuillez entrer une adresse email valide (ex: nom@exemple.com).", success: "" }));
    return;
  }

  // Vérification mot de passe >= 12 caractères
  if (password.length < 12) {
    setFormData((prev) => ({ ...prev, error: "⚠️ Le mot de passe doit contenir au moins 12 caractères.", success: "" }));
    return;
  }

  // Vérification mot de passe et confirmation
  if (password !== confirmPassword) {
    setFormData((prev) => ({ ...prev, error: "⚠️ Les mots de passe ne correspondent pas.", success: "" }));
    return;
  }

  // Si tout est bon
  setFormData({
    nom: "",
    prenom: "",
    email: "",
    password: "",
    confirmPassword: "",
    error: "",
    success: "✅ Inscription réussie !",
  });

  setTimeout(() => setFormData((prev) => ({ ...prev, success: "" })), 3000);
};


  
  return (
    <div style={styles.wrapper}>
      <div style={styles.formContainer}>
        <form onSubmit={handleSubmit}>
          <h2 style={styles.title}>Créer un compte</h2>

          <input
            type="text"
            name="nom"
            placeholder="Nom"
            value={formData.nom}
            style={styles.input}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <input
            type="text"
            name="prenom"
            placeholder="Prénom"
            value={formData.prenom}
            style={styles.input}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={formData.email}
            style={styles.input}
            onChange={handleChange}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />

          
<div style={{ position: "relative", }}>
  <input
    type={showPassword ? "text" : "password"}
    name="password"
    placeholder="Mot de passe"
    value={formData.password}
    style={{ ...styles.input, paddingRight: "40px" }}
    onChange={handleChange}
    onFocus={handleFocus}
    onBlur={handleBlur}
  />
  <span
    style={{
      position: "absolute",
      right: "10px",
      top: "40%",
      transform: "translateY(-50%)",
      cursor: "pointer",
      fontSize: "18px",
      userSelect: "none",
    }}
    onClick={() => setShowPassword(!showPassword)}>👁️</span>
</div>


<div style={{ position: "relative",}}>
  <input
    type={showConfirmPassword ? "text" : "password"}
    name="confirmPassword"
    placeholder="Confirmation Mot de passe"
    value={formData.confirmPassword}
    style={{ ...styles.input, paddingRight: "40px" }}
    onChange={handleChange}
    onFocus={handleFocus}
    onBlur={handleBlur}
  />
  <span
    style={{
      position: "absolute",
      right: "10px",
      top: "40%",
      transform: "translateY(-50%)",
      cursor: "pointer",
      fontSize: "18px",
      userSelect: "none",
    }}
    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
  >
    👁️
  </span>
</div>

          <button
            type="submit"
            style={styles.button}
            onMouseEnter={handleHover}
            onMouseLeave={handleLeave}
          >
            S’inscrire
          </button>

          {formData.error && <p style={{ ...styles.message, color: "red" }}>{formData.error}</p>}
          {formData.success && <p style={{ ...styles.message, color: "green" }}>{formData.success}</p>}

          <p style={styles.loginLink}>
            Vous avez déjà un compte ?{" "}
            <Link
              to="/connexion"
              style={styles.link}
              onMouseEnter={handleLinkHover}
              onMouseLeave={handleLinkLeave}
            >
              Se connecter
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

export default Inscription
