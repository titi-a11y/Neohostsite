import { useEffect, useState } from "react";
import Navbar from "../../components/Navbar";
import { api, getToken } from "../../lib/api";
import Link from "next/link";

export default function Admin() {
  const [users, setUsers] = useState([]);
  const [orders, setOrders] = useState([]);
  const [tickets, setTickets] = useState([]);
  const [err, setErr] = useState("");

  useEffect(() => {
    const token = getToken();
    if (!token) return setErr("Connecte-toi d’abord.");
    Promise.all([
      api("/admin/users", { token }),
      api("/admin/orders", { token }),
      api("/admin/tickets", { token }),
    ])
      .then(([u, o, t]) => {
        setUsers(u); setOrders(o); setTickets(t);
      })
      .catch(e => setErr(e.message));
  }, []);

  async function closeTicket(id) {
    const token = getToken();
    await api(/admin/tickets//close, { method: "POST", token });
    const t = await api("/admin/tickets", { token });
    setTickets(t);
  }

  return (
    <>
      <Navbar />
      <main className="max-w-6xl mx-auto px-4 py-12">
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold">Panel Admin</h1>
            <p className="text-gray-600 mt-2">Gestion utilisateurs, commandes et tickets.</p>
          </div>
          <Link href="/dashboard" className="px-4 py-2 rounded-xl bg-white border">Retour panel</Link>
        </div>

        {err && <div className="mt-4 p-3 bg-white border rounded-xl text-red-600">{err}</div>}

        <h2 className="mt-10 text-xl font-bold">Utilisateurs</h2>
        <div className="mt-3 bg-white border rounded-2xl overflow-hidden">
          <div className="grid grid-cols-3 p-4 font-semibold border-b">
            <div>ID</div><div>Email</div><div>Role</div>
          </div>
          {users.map(u => (
            <div key={u.id} className="grid grid-cols-3 p-4 border-b last:border-b-0">
              <div>#{u.id}</div><div>{u.email}</div><div>{u.role}</div>
            </div>
          ))}
          {users.length === 0 && <div className="p-4 text-gray-600">Rien à afficher.</div>}
        </div>

        <h2 className="mt-10 text-xl font-bold">Commandes</h2>
        <div className="mt-3 bg-white border rounded-2xl overflow-hidden">
          <div className="grid grid-cols-4 p-4 font-semibold border-b">
            <div>ID</div><div>Email</div><div>Plan</div><div>Status</div>
          </div>
          {orders.map(o => (
            <div key={o.id} className="grid grid-cols-4 p-4 border-b last:border-b-0">
              <div>#{o.id}</div><div>{o.email}</div><div>{o.plan_name}</div><div>{o.status}</div>
            </div>
          ))}
          {orders.length === 0 && <div className="p-4 text-gray-600">Aucune commande.</div>}
        </div>

        <h2 className="mt-10 text-xl font-bold">Tickets</h2>
        <div className="mt-3 bg-white border rounded-2xl overflow-hidden">
          <div className="grid grid-cols-4 p-4 font-semibold border-b">
            <div>ID</div><div>Email</div><div>Sujet</div><div>Action</div>
          </div>
          {tickets.map(t => (
            <div key={t.id} className="grid grid-cols-4 p-4 border-b last:border-b-0 items-center">
              <div>#{t.id}</div><div>{t.email}</div><div>{t.subject} ({t.status})</div>
              <div>
                {t.status !== "CLOSED" ? (
                  <button onClick={() => closeTicket(t.id)} className="px-3 py-2 rounded-lg bg-black text-white text-sm">
                    Fermer
                  </button>
                ) : (
                  <span className="text-sm text-gray-500">Fermé</span>
                )}
              </div>
            </div>
          ))}
          {tickets.length === 0 && <div className="p-4 text-gray-600">Aucun ticket.</div>}
        </div>
      </main>
    </>
  );
}
