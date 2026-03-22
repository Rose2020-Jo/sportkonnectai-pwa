import { useEffect, useState } from "react";
import { supabase } from "../supabase";

export default function Dashboard({ user }) {
  const [profile, setProfile] = useState(null);
  const [offers, setOffers] = useState([]);
  const [highlights, setHighlights] = useState([]);

  useEffect(() => {
    const load = async () => {
      const { data: p } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", user.id)
        .maybeSingle();
      setProfile(p);

      const { data: o } = await supabase
        .from("offers")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5);
      setOffers(o || []);

      const { data: h } = await supabase
        .from("highlights")
        .select("*")
        .eq("athlete_id", user.id)
        .order("created_at", { ascending: false })
        .limit(3);
      setHighlights(h || []);
    };
    load();
  }, [user.id]);

  const marketValue = 12000; // placeholder IA

  return (
    <div className="p-4 space-y-4">
      <header className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-full bg-slate-700" />
        <div>
          <p className="font-semibold">
            {profile?.full_name || user.email}
          </p>
          <p className="text-xs text-slate-400">
            {profile?.sport || "Sport non défini"}
          </p>
        </div>
        {profile?.verified && (
          <span className="ml-auto text-xs bg-blue-600 px-2 py-1 rounded-full">
            Vérifié
          </span>
        )}
      </header>

      <section className="bg-slate-900 rounded-xl p-4">
        <p className="text-sm text-slate-400 mb-1">Valeur marchande estimée</p>
        <p className="text-2xl font-bold text-red-400">
          {marketValue.toLocaleString()} $
        </p>
        <p className="text-xs text-slate-500">
          Basée sur performances, réseaux sociaux et marché (IA).
        </p>
        <div className="mt-3 h-16 bg-slate-800 rounded flex items-center justify-center text-xs text-slate-500">
          Graphique (placeholder)
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold mb-2">Opportunités de contrats</h2>
        <div className="space-y-2">
          {offers.map((offer) => (
            <div
              key={offer.id}
              className="bg-slate-900 rounded-lg p-3 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded bg-slate-700" />
              <div className="flex-1">
                <p className="text-sm font-semibold">{offer.title}</p>
                <p className="text-xs text-slate-400">
                  {offer.partner_name} • {offer.amount} {offer.currency} •{" "}
                  {offer.duration}
                </p>
                {offer.verified && (
                  <span className="inline-block mt-1 text-[10px] bg-blue-700 px-2 py-0.5 rounded-full">
                    Vérifié
                  </span>
                )}
              </div>
            </div>
          ))}
          {offers.length === 0 && (
            <p className="text-xs text-slate-500">
              Aucune offre pour le moment.
            </p>
          )}
        </div>
      </section>

      <section>
        <h2 className="text-sm font-semibold mb-2">Performances récentes</h2>
        <div className="space-y-2">
          {highlights.map((h) => (
            <div
              key={h.id}
              className="bg-slate-900 rounded-lg p-3 text-xs text-slate-300"
            >
              <p>Vidéo : {h.video_url}</p>
            </div>
          ))}
          {highlights.length === 0 && (
            <p className="text-xs text-slate-500">
              Aucun moment fort ajouté.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
