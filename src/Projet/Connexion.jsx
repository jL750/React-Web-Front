import { Link } from "react-router-dom";
import { useState, useRef, useEffect, useContext } from "react";
import { UserContext } from "./Context/UserContext.jsx";

function Connexion() {
  const { login } = useContext(UserContext);

  // Champs du formulaire
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    error: "",
    success: "",
  });

  // Erreurs individuelles
  const [erreurEmail, setErreurEmail] = useState("");
  const [erreurPassword, setErreurPassword] = useState("");

  // Afficher/Masquer le MDP
  const [showPassword, setShowPassword] = useState(false);

  const emailInputRef = useRef(null);

  useEffect(() => {
    if (emailInputRef.current) emailInputRef.current.focus();
  }, []);

  // Validation en temps réel
  const EmailChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, email: value, error: "", success: "" }));

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (value.trim() === "") setErreurEmail("⚠️ L'email est requis.");
    else if (!emailRegex.test(value)) setErreurEmail("⚠️ Email invalide.");
    else setErreurEmail("");
  };

  const PasswordChange = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({ ...prev, password: value, error: "", success: "" }));
    if (value.trim() === "") setErreurPassword("⚠️ Le mot de passe est requis.");
    else if (value.length < 12) setErreurPassword("⚠️ Le mot de passe doit contenir au moins 12 caractères.");
    else setErreurPassword("");
  };

  // Soumission du formulaire
  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      setFormData((prev) => ({ ...prev, error: "⚠️ Veuillez remplir tous les champs.", success: "" }));
      return;
    }

    try {
      const res = await fetch("http://localhost:3000/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setFormData((prev) => ({ ...prev, error: data.message || "Erreur", success: "" }));
      } else {
        // Tout ton code visuel reste identique
        setFormData({
          email: "",
          password: "",
          error: "",
          success: "✅ Connexion réussie !",
        });
        setErreurEmail("");
        setErreurPassword("");

        // Appel du contexte utilisateur pour stocker les infos
        login({ email: data.email, nom: data.nom });
      }
    } catch {
      setFormData((prev) => ({ ...prev, error: "Erreur serveur", success: "" }));
    }
  };

  // Styles identiques à ton code initial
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

  // Focus/blur/hover
  const handleFocus = (e) => (e.target.style.borderColor = "#4EA3FF");
  const handleBlur = (e) => (e.target.style.borderColor = "#dcdcdc");
  const handleHover = (e) => (e.target.style.backgroundColor = "#3793f5");
  const handleLeave = (e) => (e.target.style.backgroundColor = "#4EA3FF");
  const handleLinkHover = (e) => (e.target.style.textDecoration = "underline");
  const handleLinkLeave = (e) => (e.target.style.textDecoration = "none");

  return (
    <div style={styles.formContainer}>
      <form onSubmit={handleSubmit}>
        <h2 style={styles.title}>Connexion</h2>

        {/* Email */}
        <input
          ref={emailInputRef}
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

        <button
          type="submit"
          style={styles.button}
          onMouseEnter={handleHover}
          onMouseLeave={handleLeave}
        >
          Se connecter
        </button>

        {formData.success && <p style={{ ...styles.message, color: "green" }}>{formData.success}</p>}
        {formData.error && <p style={{ ...styles.message, color: "red" }}>{formData.error}</p>}

        <p style={styles.loginLink}>
          Pas encore de compte ?{" "}
          <Link
            to="/inscription"
            style={styles.link}
            onMouseEnter={handleLinkHover}
            onMouseLeave={handleLinkLeave}
          >
            S'inscrire
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Connexion;
