import { useState } from "react";
import { supabase } from "../supabase";

export default function AuthScreen() {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signInWithPassword({
      email: form.email,
      password: form.password
    });
    if (error) setError(error.message);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    const { error } = await supabase.auth.signUp({
      email: form.email,
      password: form.password
    });
    if (error) setError(error.message);
    else setMsg("Compte créé. Vérifie ton email si la confirmation est activée.");
  };

  return (
    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-slate-900 rounded-xl p-6 shadow-lg">
        <h1 className="text-2xl font-bold mb-4 text-center">SportKonnectAI</h1>
        <div className="flex mb-4">
          <button
            className={`flex-1 py-2 ${mode === "login" ? "bg-blue-600" : "bg-slate-800"}`}
            onClick={() => setMode("login")}
          >
            Connexion
          </button>
          <button
            className={`flex-1 py-2 ${mode === "register" ? "bg-blue-600" : "bg-slate-800"}`}
            onClick={() => setMode("register")}
          >
            Inscription
          </button>
        </div>

        <form onSubmit={mode === "login" ? handleLogin : handleRegister} className="space-y-3">
          <input
            type="email"
            name="email"
            placeholder="Email"
            className="w-full px-3 py-2 rounded bg-slate-800"
            onChange={handleChange}
          />
          <input
            type="password"
            name="password"
            placeholder="Mot de passe"
            className="w-full px-3 py-2 rounded bg-slate-800"
            onChange={handleChange}
          />
          <button className="w-full py-2 bg-red-600 rounded mt-2">
            {mode === "login" ? "Se connecter" : "Créer un compte"}
          </button>
        </form>

        {error && <p className="text-red-400 mt-3 text-sm">{error}</p>}
        {msg && <p className="text-green-400 mt-3 text-sm">{msg}</p>}
      </div>
    </div>
  );
}
