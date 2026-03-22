import { useParams } from "react-router-dom";

export default function Negotiation() {
  const { contractId } = useParams();

  return (
    <div className="p-4 space-y-3">
      <h1 className="text-lg font-semibold mb-2">Négociation</h1>
      <p className="text-xs text-slate-400">
        Interface de chat IA (placeholder) pour le contrat / offre : {contractId}
      </p>
      <div className="h-64 bg-slate-900 rounded p-3 text-xs text-slate-400">
        Zone de chat IA à implémenter.
      </div>
    </div>
  );
}
