import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function Profile({ user }) {
  const [profile, setProfile] = useState({
    full_name: "",
    sport: "",
    country: "",
    languages: []
  });
  const [msg, setMsg] = useState("");

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      if (data) {
        setProfile({
          full_name: data.full_name || "",
          sport: data.sport || "",
          country: data.country || "",
          languages: data.languages || []
        });
      }
    };
    load();
  }, [user.id]);

  const handleChange = (e) =>
    setProfile({ ...profile, [e.target.name]: e.target.value });

  const handleSave = async (e) => {
    e.preventDefault();
    setMsg("");
    const { error } = await supabase.from("profiles").upsert({
      id: user.id,
      full_name: profile.full_name,
      sport: profile.sport,
      country: profile.country,
      languages: profile.languages
    });
    if (!error) setMsg("Profil mis à jour.");
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="p-4 space-y-4">
      <h1 className="text-lg font-semibold mb-2">Mon profil</h1>
      <form onSubmit={handleSave} className="space-y-3">
        <input
          name="full_name"
          placeholder="Nom complet"
          className="w-full px-3 py-2 rounded bg-slate-800 text-sm"
          value={profile.full_name}
          onChange={handleChange}
        />
        <input
          name="sport"
          placeholder="Sport"
          className="w-full px-3 py-2 rounded bg-slate-800 text-sm"
          value={profile.sport}
          onChange={handleChange}
        />
        <input
          name="country"
          placeholder="Pays"
          className="w-full px-3 py-2 rounded bg-slate-800 text-sm"
          value={profile.country}
          onChange={handleChange}
        />
        <button className="w-full py-2 bg-blue-600 rounded text-sm">
          Enregistrer
        </button>
      </form>
      {msg && <p className="text-xs text-green-400">{msg}</p>}

      <button
        onClick={handleLogout}
        className="w-full py-2 bg-red-600 rounded text-sm mt-4"
      >
        Déconnexion
      </button>
    </div>
  );
}
