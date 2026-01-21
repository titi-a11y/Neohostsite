import { useState } from "react";
import { api } from "../lib/api";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import Link from "next/link";

export default function Register() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const data = await api("/auth/register", { method: "POST", body: { email, password } });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (e) { setErr(e.message); }
  }

  return (
    <>
      <Navbar />
      <main className="max-w-md mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Créer un compte</h1>
        <p className="text-gray-600 mt-2">Accède au panel client NeoHost.</p>

        {err && <p className="mt-3 text-red-600">{err}</p>}

        <form onSubmit={submit} className="mt-6 space-y-3 bg-white border rounded-2xl p-6 shadow-sm">
          <input className="w-full border rounded-xl p-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="w-full border rounded-xl p-3" placeholder="Mot de passe" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="w-full rounded-xl p-3 bg-black text-white font-semibold">Créer</button>
          <p className="text-sm text-gray-600">
            Déjà un compte ? <Link className="underline" href="/login">Se connecter</Link>
          </p>
        </form>
      </main>
    </>
  );
}
