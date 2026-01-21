import { useState } from "react";
import { api } from "../lib/api";
import { useRouter } from "next/router";
import Navbar from "../components/Navbar";
import Link from "next/link";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const router = useRouter();

  async function submit(e) {
    e.preventDefault();
    setErr("");
    try {
      const data = await api("/auth/login", { method: "POST", body: { email, password } });
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      router.push("/dashboard");
    } catch (e) { setErr(e.message); }
  }

  return (
    <>
      <Navbar />
      <main className="max-w-md mx-auto px-4 py-12">
        <h1 className="text-2xl font-bold">Connexion</h1>
        <p className="text-gray-600 mt-2">Connecte-toi pour commander et gérer tes services.</p>

        {err && <p className="mt-3 text-red-600">{err}</p>}

        <form onSubmit={submit} className="mt-6 space-y-3 bg-white border rounded-2xl p-6 shadow-sm">
          <input className="w-full border rounded-xl p-3" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
          <input className="w-full border rounded-xl p-3" placeholder="Mot de passe" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <button className="w-full rounded-xl p-3 bg-black text-white font-semibold">Se connecter</button>
          <p className="text-sm text-gray-600">
            Pas de compte ? <Link className="underline" href="/register">Créer un compte</Link>
          </p>
        </form>
      </main>
    </>
  );
}
