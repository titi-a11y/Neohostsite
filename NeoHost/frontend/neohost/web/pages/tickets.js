import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import { api, getToken } from "../lib/api";
import Link from "next/link";

export default function Tickets() {
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [tickets, setTickets] = useState([]);
  const [info, setInfo] = useState("");
  const token = getToken();

  async function load() {
    const data = await api("/tickets/mine", { token });
    setTickets(data);
  }

  useEffect(() => { if (token) load().catch(()=>{}); }, [token]);

  async function submit(e) {
    e.preventDefault();
    setInfo("");
    await api("/tickets/create", { method: "POST", body: { subject, message }, token });
    setSubject(""); setMessage("");
    setInfo("✅ Ticket envoyé !");
    await load();
  }

  if (!token) {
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
        <div className="flex items-end justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold">Support (tickets)</h1>
            <p className="text-gray-600 mt-2">Ouvre un ticket et suis l’état.</p>
          </div>
          <Link href="/dashboard" className="px-4 py-2 rounded-xl bg-white border">Retour panel</Link>
        </div>

        {info && <div className="mt-4 p-3 rounded-xl bg-white border">{info}</div>}

        <form onSubmit={submit} className="mt-6 bg-white border rounded-2xl p-6 space-y-3 shadow-sm">
          <input className="w-full border rounded-xl p-3" placeholder="Sujet" value={subject} onChange={e=>setSubject(e.target.value)} />
          <textarea className="w-full border rounded-xl p-3 min-h-[120px]" placeholder="Message" value={message} onChange={e=>setMessage(e.target.value)} />
          <button className="rounded-xl bg-black text-white px-5 py-3 font-semibold">Envoyer</button>
        </form>

        <h2 className="mt-10 text-xl font-bold">Mes tickets</h2>
        <div className="mt-4 bg-white border rounded-2xl overflow-hidden">
          <div className="grid grid-cols-3 p-4 font-semibold border-b">
            <div>ID</div><div>Sujet</div><div>Status</div>
          </div>
          {tickets.map(t => (
            <div key={t.id} className="grid grid-cols-3 p-4 border-b last:border-b-0">
              <div>#{t.id}</div>
              <div>{t.subject}</div>
              <div>{t.status}</div>
            </div>
          ))}
          {tickets.length === 0 && <div className="p-4 text-gray-600">Aucun ticket.</div>}
        </div>
      </main>
    </>
  );
}
