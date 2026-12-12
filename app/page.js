"use client";
import React, { useState, useEffect } from "react";

export default function KedMusicAI() {
  const [projects, setProjects] = useState([]);
  const [id, setId] = useState(null);
  const [tab, setTab] = useState("chanson");
  const [title, setTitle] = useState("");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const s = localStorage.getItem("ked_v2");
    if (s) setProjects(JSON.parse(s));
  }, []);

  const save = (list) => {
    setProjects(list);
    localStorage.setItem("ked_v2", JSON.stringify(list));
  };

  const cur = projects.find((p) => p.id === id);

  const add = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const item = {
      id: Date.now().toString(),
      title: title.trim(),
      style: "Afro-Love / Zouk",
      mood: "Romantique & Doux",
      lyrics: "[Couplet 1]\nÉcris tes paroles ici...\n\n[Refrain]\nTon refrain ici...",
      video: "Scène 1 (0:00 - 0:30) : Plan large au coucher du soleil.",
      podcast: "Intro : Bienvenue dans cet épisode...",
    };
    save([item, ...projects]);
    setTitle("");
    setId(item.id);
  };

  const edit = (fields) => save(projects.map((p) => (p.id === id ? { ...p, ...fields } : p)));
  const prompt = cur ? `Style: ${cur.style}, Mood: ${cur.mood}, Studio quality.\n\nLyrics:\n${cur.lyrics}` : "";

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 pb-20">
      <header className="max-w-xl mx-auto flex items-center gap-3 border-b border-zinc-800 pb-4 mb-6">
        {cur && (
          <button onClick={() => setId(null)} className="px-3 py-1 rounded-lg bg-zinc-900 text-sm">
            ← Retour
          </button>
        )}
        <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center text-black font-bold">K</div>
        <div>
          <h1 className="font-bold text-base leading-none">KED MUSIC AI</h1>
          <span className="text-xs text-emerald-400">Studio v2.0</span>
        </div>
      </header>

      {!cur ? (
        <main className="max-w-xl mx-auto space-y-6">
          <form onSubmit={add} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex gap-2">
            <input
              type="text"
              placeholder="Titre de la chanson..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm"
            />
            <button type="submit" className="bg-emerald-500 text-black font-semibold px-4 py-2 rounded-xl text-sm">
              + Créer
            </button>
          </form>

          <div className="space-y-2">
            {projects.map((p) => (
              <div key={p.id} onClick={() => setId(p.id)} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex justify-between items-center cursor-pointer">
                <div>
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-xs text-zinc-400">{p.style}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    save(projects.filter((x) => x.id !== p.id));
                  }}
                  className="text-xs text-red-400"
                >
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </main>
      ) : (
        <main className="max-w-xl mx-auto space-y-4">
          <h2 className="text-xl font-bold">{cur.title}</h2>
          <div className="grid grid-cols-3 gap-2 bg-zinc-900 p-1 rounded-xl">
            {["chanson", "video", "podcast"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className={`py-2 rounded-lg text-xs font-semibold uppercase ${tab === t ? "bg-zinc-800 text-emerald-400" : "text-zinc-400"}`}
              >
                {t}
              </button>
            ))}
          </div>

          {tab === "chanson" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <select value={cur.style} onChange={(e) => edit({ style: e.target.value })} className="bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-xs">
                  {["Afro-Love / Zouk", "Rumba Congolaise", "Amapiano", "Rap / Drill", "R&B", "Gospel"].map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <select value={cur.mood} onChange={(e) => edit({ mood: e.target.value })} className="bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-xs">
                  {["Romantique & Doux", "Dansant & Énergique", "Mélancolique", "Festif"].map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <textarea rows={7} value={cur.lyrics} onChange={(e) => edit({ lyrics: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-sm" />

              <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-3 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-emerald-400">Prompt Suno / Udio</span>
                  <button
                    onClick={() => {
                      navigator.clipboard.writeText(prompt);
                      setCopied(true);
                      setTimeout(() => setCopied(false), 2000);
                    }}
                    className="bg-emerald-500 text-black text-xs font-semibold px-3 py-1 rounded-lg"
                  >
                    {copied ? "Copié !" : "Copier"}
                  </button>
                </div>
                <pre className="text-xs text-zinc-300 whitespace-pre-wrap bg-zinc-950 p-2 rounded-xl">{prompt}</pre>
              </div>
            </div>
          )}

          {tab === "video" && (
            <textarea rows={8} value={cur.video} onChange={(e) => edit({ video: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-sm" />
          )}

          {tab === "podcast" && (
            <textarea rows={8} value={cur.podcast} onChange={(e) => edit({ podcast: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-sm" />
          )}
        </main>
      )}
    </div>

  );
}
