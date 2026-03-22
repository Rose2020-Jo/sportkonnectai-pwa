import { useParams } from "react-router-dom";

export default function Contract() {
  const { contractId } = useParams();

  const handleSign = () => {
    alert("Ici : OTP + enregistrement blockchain (à implémenter).");
  };

  return (
    <div className="p-4 space-y-3">
      <h1 className="text-lg font-semibold mb-2">Contrat intelligent</h1>
      <p className="text-xs text-slate-400">
        Résumé du contrat #{contractId} (placeholder).
      </p>
      <div className="bg-slate-900 rounded p-3 text-xs text-slate-300">
        Détails du contrat à afficher ici.
      </div>
      <button
        className="w-full py-2 bg-red-600 rounded text-sm"
        onClick={handleSign}
      >
        Signer (OTP)
      </button>
    </div>
  );
}
