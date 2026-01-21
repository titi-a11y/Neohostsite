import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { api, getToken, getUser } from "../lib/api";
import Link from "next/link";

export default function Dashboard() {
  const [orders, setOrders] = useState([]);
  const user = getUser();

  useEffect(() => {
    const token = getToken();
    if (!token) return;
    api("/orders/mine", { token }).then(setOrders).catch(()=>{});
  }, []);

  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    window.location.href = "/";
  }

  if (!getToken()) {
    return (
      <>
        <Navbar />
        <main className="max-w-3xl mx-auto px-4 py-12">
          <h1 className="text-2xl font-bold">Tu dois te connecter</h1>
          <Link className="underline" href="/login">Aller à la connexion</Link>
        </main>
      </>
    );
  }

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold">Panel client</h1>
            <p className="text-gray-600 mt-2">Connecté : <b>{user?.email}</b></p>
          </div>
          <button onClick={logout} className="px-4 py-2 rounded-xl bg-white border">Déconnexion</button>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/order" className="px-4 py-2 rounded-xl bg-black text-white">Commander</Link>
          <Link href="/tickets" className="px-4 py-2 rounded-xl bg-white border">Support</Link>
          <Link href="/admin" className="px-4 py-2 rounded-xl bg-white border">Admin</Link>
        </div>

        <h2 className="mt-10 text-xl font-bold">Mes commandes</h2>
        <div className="mt-4 bg-white border rounded-2xl overflow-hidden">
          <div className="grid grid-cols-3 p-4 font-semibold border-b">
            <div>ID</div><div>Offre</div><div>Status</div>
          </div>
          {orders.map(o => (
            <div key={o.id} className="grid grid-cols-3 p-4 border-b last:border-b-0">
              <div>#{o.id}</div>
              <div>{o.plan_name}</div>
              <div>{o.status}</div>
            </div>
          ))}
          {orders.length === 0 && <div className="p-4 text-gray-600">Aucune commande.</div>}
        </div>
      </main>
    </>
  );
}
