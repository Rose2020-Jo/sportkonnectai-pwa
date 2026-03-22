import { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";

export default function Offers() {
  const [offers, setOffers] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from("offers")
        .select("*")
        .order("created_at", { ascending: false });
      setOffers(data || []);
    };
    load();
  }, []);

  return (
    <div className="p-4 space-y-3">
      <h1 className="text-lg font-semibold mb-2">Contrats & offres</h1>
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
          </div>
          <button
            className="text-xs bg-red-600 px-2 py-1 rounded"
            onClick={() => navigate(`/negotiation/${offer.id}`)}
          >
            Négocier
          </button>
        </div>
      ))}
      {offers.length === 0 && (
        <p className="text-xs text-slate-500">Aucune offre disponible.</p>
      )}
    </div>
  );
}
