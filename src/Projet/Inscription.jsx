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

  const nomInputRef = useRef(null);

  
  useEffect(() => {
    if (nomInputRef.current) {
      nomInputRef.current.focus();
      console.log("Focus mis sur le champ nom :", nomInputRef.current);
    }
  }, []);

  // Erreurs individuelles
  const [erreurNom, setErreurNom] = useState("");
  const [erreurPrenom, setErreurPrenom] = useState("");
  const [erreurEmail, setErreurEmail] = useState("");
  const [erreurPassword, setErreurPassword] = useState("");
  const [erreurConfirm, setErreurConfirm] = useState("");

  // Afficher/Masquer le MDP
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Styles IDENTIQUES à la connexion
  const styles = {
    formContainer: {
      background: "#ffffff",
      border: "1.8px solid #000000",
      borderRadius: "16px",
      padding: "40px 45px",
      boxShadow: "0 2px 8px rgba(0, 0, 0, 0.05)",
      width: "360px",
      textAlign: "center",
      position: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
      margin: 0,
    },
    title: {
      marginBottom: "25px",
      fontSize: "22px",
      fontWeight: "600",
      color: "#111",
    },
    input: {
      width: "100%",
      padding: "13px 14px",
      marginBottom: "5px",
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
    loginLink: { 
      textAlign: "center", 
      marginTop: "18px", 
      fontSize: "14px", 
      color: "#222" 
    },
    link: { 
      color: "#6a4eff", 
      textDecoration: "none", 
      fontWeight: "500" 
    },
    message: { 
      marginTop: "10px", 
      fontSize: "14px" 
    },
    errorText: { 
      height: "16px", 
      fontSize: "12px", 
      color: "red", 
      margin: "2px 0 8px 0",
      textAlign: "left",
    },
  };

  // Focus/blur/hover (identiques à la connexion)
  const handleFocus = (e) => (e.target.style.borderColor = "#4EA3FF");
  const handleBlur = (e) => (e.target.style.borderColor = "#dcdcdc");
  const handleHover = (e) => (e.target.style.backgroundColor = "#3793f5");
  const handleLeave = (e) => (e.target.style.backgroundColor = "#4EA3FF");
  const handleLinkHover = (e) => (e.target.style.textDecoration = "underline");
  const handleLinkLeave = (e) => (e.target.style.textDecoration = "none");

  // Validation en temps réel
  const NameChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, nom: value, error: "", success: "" }));
    if (value.trim() === "") setErreurNom("⚠️ Le nom est requis.");
    else if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(value))
      setErreurNom("⚠️ Le nom ne doit contenir que des lettres.");
    else setErreurNom("");

    console.log({
    nom: value,
    prenom: formData.prenom,
    email: formData.email,
    password: formData.password,
    confirmPassword: formData.confirmPassword
  });
  };

  const PrenomChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, prenom: value, error: "", success: "" }));
    if (value.trim() === "") setErreurPrenom("⚠️ Le prénom est requis.");
    else if (!/^[A-Za-zÀ-ÖØ-öø-ÿ\s]+$/.test(value))
      setErreurPrenom("⚠️ Le prénom ne doit contenir que des lettres.");
    else setErreurPrenom("");
  };


  // Vérif champs email
  const EmailChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, email: value, error: "", success: "" }));
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    //si champs vide
    if (value.trim() === "") setErreurEmail("⚠️ L'email est requis.");
    else if (!emailRegex.test(value)) setErreurEmail("⚠️ Email invalide.");
    else setErreurEmail("");
  };


  // Vérif champs password
  const PasswordChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, password: value, error: "", success: "" }));
    if (value.trim() === "") setErreurPassword("⚠️ Le mot de passe est requis.");
    else if (value.length < 12)
      setErreurPassword("⚠️ Le mot de passe doit contenir au moins 12 caractères.");
    else setErreurPassword("");
  };

  // Vérif champs confirm password
  const ConfirmPasswordChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, confirmPassword: value, error: "", success: "" }));
    if (value.trim() === "") setErreurConfirm("⚠️ Veuillez confirmer le mot de passe.");
    else if (value !== formData.password)
      setErreurConfirm("⚠️ Les mots de passe ne correspondent pas.");
    else setErreurConfirm("");
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const { nom, prenom, email, password, confirmPassword } = formData;

  // Validation locale
  if (!nom || !prenom || !email || !password || !confirmPassword) {
    setFormData((prev) => ({
      ...prev,
      error: "⚠️ Veuillez remplir tous les champs.",
      success: "",
    }));
    return;
  }

  if (password !== confirmPassword) {
    setFormData((prev) => ({
      ...prev,
      error: "⚠️ Les mots de passe ne correspondent pas.",
      success: "",
    }));
    return;
  }

  try {
    const res = await fetch("http://localhost:3000/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nom, prenom, email, password }),
    });

    const data = await res.json();

    if (!res.ok) {
      setFormData((prev) => ({ ...prev, error: data.message || "Erreur", success: "" }));
    } else {
      setFormData({
        nom: "",
        prenom: "",
        email: "",
        password: "",
        confirmPassword: "",
        error: "",
        success: "✅ Inscription réussie !",
      });
      setErreurNom("");
      setErreurPrenom("");
      setErreurEmail("");
      setErreurPassword("");
      setErreurConfirm("");
    }
  } catch (err) {
    setFormData((prev) => ({ ...prev, error: "Erreur serveur", success: "" }));
  }
};

  return (
    // STRUCTURE IDENTIQUE à la connexion
    <div style={styles.formContainer}>
      <form onSubmit={handleSubmit}>
        <h2 style={styles.title}>Créer un compte</h2>

        {/* Nom */}
        <input
          ref={nomInputRef}
          type="text"
          placeholder="Nom"
          value={formData.nom}
          onChange={NameChange}
          style={styles.input}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <p style={styles.errorText}>{erreurNom}</p>

        {/* Prénom */}
        <input
          type="text"
          placeholder="Prénom"
          value={formData.prenom}
          onChange={PrenomChange}
          style={styles.input}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <p style={styles.errorText}>{erreurPrenom}</p>

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          value={formData.email}
          onChange={EmailChange}
          style={styles.input}
          onFocus={handleFocus}
          onBlur={handleBlur}
        />
        <p style={styles.errorText}>{erreurEmail}</p>

        {/* Mot de passe */}
        <div style={{ position: "relative", marginBottom: "5px" }}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Mot de passe"
            value={formData.password}
            onChange={PasswordChange}
            style={{ ...styles.input, paddingRight: "40px", marginBottom: 0 }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <span
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              fontSize: "18px",
            }}
            onClick={() => setShowPassword(!showPassword)}
          >
            👁️
          </span>
        </div>
        <p style={styles.errorText}>{erreurPassword}</p>

        {/* Confirmation mot de passe */}
        <div style={{ position: "relative", marginBottom: "5px" }}>
          <input
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirmation Mot de passe"
            value={formData.confirmPassword}
            onChange={ConfirmPasswordChange}
            style={{ ...styles.input, paddingRight: "40px", marginBottom: 0 }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          <span
            style={{
              position: "absolute",
              right: "10px",
              top: "50%",
              transform: "translateY(-50%)",
              cursor: "pointer",
              fontSize: "18px",
            }}
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            👁️
          </span>
        </div>
        <p style={styles.errorText}>{erreurConfirm}</p>

        <button
          type="submit"
          style={styles.button}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          S'inscrire
        </button>

        {formData.success && (
          <p style={{ ...styles.message, color: "green" }}>{formData.success}</p>
        )}
        {formData.error && (
          <p style={{ ...styles.message, color: "red" }}>{formData.error}</p>
        )}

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
  );
}

export default Inscription;