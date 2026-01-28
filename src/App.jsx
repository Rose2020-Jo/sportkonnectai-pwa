import { useState } from "react";
import "./App.css";

import { auth, db } from "./firebase";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword
} from "firebase/auth";
import {
  setDoc,
  doc,
  getDoc
} from "firebase/firestore";

function App() {
  const [screen, setScreen] = useState("home"); // home | register | login | profile
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [userData, setUserData] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ---------------------- RÉCUPÉRATION DES DONNÉES FIRESTORE ----------------------
  const getUserData = async (uid) => {
    const ref = doc(db, "users", uid);
    const snap = await getDoc(ref);

    if (snap.exists()) {
      return snap.data();
    } else {
      return null;
    }
  };

  // ---------------------- INSCRIPTION FIREBASE ----------------------
  const handleRegister = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.password) {
      setError("Tous les champs sont obligatoires.");
      setMessage("");
      return;
    }

    try {
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        form.email,
        form.password
      );

      const user = userCredential.user;

      await setDoc(doc(db, "users", user.uid), {
        name: form.name,
        email: form.email,
        createdAt: new Date()
      });

      setMessage(`Bienvenue ${form.name} !`);
      setError("");

      const data = await getUserData(user.uid);
      setUserData(data);
      setScreen("profile");

    } catch (err) {
      setError(err.message);
      setMessage("");
    }
  };

  // ---------------------- CONNEXION FIREBASE ----------------------
  const handleLogin = async (e) => {
    e.preventDefault();

    if (!form.email || !form.password) {
      setError("Email et mot de passe requis.");
      setMessage("");
      return;
    }

    try {
      await signInWithEmailAndPassword(auth, form.email, form.password);

      const user = auth.currentUser;

      if (user) {
        const data = await getUserData(user.uid);
        setUserData(data);
        setScreen("profile");
      }

      setMessage("");
      setError("");

    } catch {
      setError("Email ou mot de passe incorrect.");
      setMessage("");
    }
  };

  // ---------------------- DÉCONNEXION ----------------------
  const handleLogout = () => {
    auth.signOut();
    setUserData(null);
    setForm({ name: "", email: "", password: "" });
    setScreen("home");
  };

  return (
    <div className="container">

      {/* ---------------- ÉCRAN D’ACCUEIL ---------------- */}
      {screen === "home" && (
        <div className="home-screen">
          <h1>Écran d'accueil</h1>

          <img src="/logo.jpg" alt="SportKonnectAI Logo" className="logo" />

          <h2>SportKonnectAI</h2>

          <div className="buttons">
            <button className="btn" onClick={() => setScreen("register")}>
              Créer un compte
            </button>
            <button className="btn" onClick={() => setScreen("login")}>
              Se connecter
            </button>
          </div>

          <footer>
            <a href="#">Termes et Conditions</a> |{" "}
            <a href="#">Politique de confidentialité</a>
          </footer>
        </div>
      )}

      {/* ---------------- FORMULAIRE INSCRIPTION ---------------- */}
      {screen === "register" && (
        <div className="form-screen">
          <h2>Créer un compte</h2>

          <form onSubmit={handleRegister}>
            <input
              type="text"
              name="name"
              placeholder="Nom complet"
              value={form.name}
              onChange={handleChange}
            />

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Mot de passe"
              value={form.password}
              onChange={handleChange}
            />

            <button className="btn" type="submit">
              Créer mon compte
            </button>
          </form>

          {error && <p className="error">{error}</p>}
          {message && <p className="success">{message}</p>}

          <button className="link" onClick={() => setScreen("home")}>
            Retour
          </button>
        </div>
      )}

      {/* ---------------- FORMULAIRE CONNEXION ---------------- */}
      {screen === "login" && (
        <div className="form-screen">
          <h2>Se connecter</h2>

          <form onSubmit={handleLogin}>
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
            />

            <input
              type="password"
              name="password"
              placeholder="Mot de passe"
              value={form.password}
              onChange={handleChange}
            />

            <button className="btn" type="submit">
              Connexion
            </button>
          </form>

          {error && <p className="error">{error}</p>}
          {message && <p className="success">{message}</p>}

          <button className="link" onClick={() => setScreen("home")}>
            Retour
          </button>
        </div>
      )}

      {/* ---------------- ÉCRAN PROFIL ---------------- */}
      {screen === "profile" && userData && (
        <div className="profile-screen">
          <h2>Mon Profil</h2>

          <p><strong>Nom :</strong> {userData.name}</p>
          <p><strong>Email :</strong> {userData.email}</p>
          <p>
            <strong>Compte créé le :</strong>{" "}
            {new Date(userData.createdAt.seconds * 1000).toLocaleString()}
          </p>

          <button className="btn" onClick={handleLogout}>
            Déconnexion
          </button>

          <button className="link" onClick={() => setScreen("home")}>
            Retour à l'accueil
          </button>
        </div>
      )}

    </div>
  );
}

export default App;
