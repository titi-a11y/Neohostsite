import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { api, getToken } from "../lib/api";
import Link from "next/link";

export default function Order() {
  const [plans, setPlans] = useState([]);
  const [msg, setMsg] = useState("");

  useEffect(() => { api("/plans").then(setPlans).catch(()=>{}); }, []);

  async function commander(plan_id) {
    setMsg("");
    const token = getToken();
    if (!token) return setMsg("Connecte-toi d’abord (login) !");
    try {
      await api("/orders/create", { method: "POST", body: { plan_id }, token });
      setMsg("✅ Commande créée (MVP : paiement simulé). Va dans ton dashboard !");
    } catch (e) { setMsg(e.message); }
  }

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold">Commander</h1>
            <p className="text-gray-600 mt-2">Choisis l’offre qui te convient.</p>
          </div>
          <Link href="/dashboard" className="px-4 py-2 rounded-xl bg-white border">
            Aller au panel
          </Link>
        </div>

        {msg && <div className="mt-4 p-3 rounded-xl bg-white border">{msg}</div>}

        <div className="mt-8 grid md:grid-cols-3 gap-6">
          {plans.map(p => (
            <div key={p.id} className="bg-white rounded-2xl border shadow-sm p-6">
              <div className="text-xl font-bold">{p.name}</div>
              <div className="text-gray-600 mt-1">{(p.price_cents/100).toFixed(2)} €</div>

              <div className="mt-4 text-sm text-gray-700 space-y-1">
                <div>RAM: {p.ram_mb} MB</div>
                <div>Disque: {p.disk_mb} MB</div>
                <div>CPU: {p.cpu_percent}%</div>
              </div>

              <button
                onClick={() => commander(p.id)}
                className="mt-6 w-full rounded-xl bg-black text-white py-3 font-semibold"
              >
                Commander
              </button>
            </div>
          ))}
        </div>

        <p className="mt-10 text-sm text-gray-600">
          Pas de compte ? <Link className="underline" href="/register">Créer un compte</Link>
        </p>
      </main>
    </>
  );
}
