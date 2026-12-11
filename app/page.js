"use client";

import React, { useState, useEffect } from "react";
import {
  Music,
  Video,
  Mic,
  FolderPlus,
  Sparkles,
  Copy,
  Check,
  Trash2,
  Settings,
  CheckSquare,
  Square,
  Plus,
  ChevronLeft,
  Sliders,
} from "lucide-react";

const STYLES = [
  "Afro-Love / Zouk",
  "Rumba Congolaise Moderne",
  "Amapiano / Afrobeats",
  "Rap / Drill Mélodique",
  "R&B / Soul",
  "Gospel / Louange",
];

const AMBIANCES = [
  "Romantique & Doux",
  "Dansant & Énergique",
  "Mélancolique & Profond",
  "Festif & Club",
];

export default function KedMusicAI() {
  const [projects, setProjects] = useState([]);
  const [activeId, setActiveId] = useState(null);
  const [tab, setTab] = useState("chanson");
  const [title, setTitle] = useState("");
  const [copied, setCopied] = useState(false);
  const [showApi, setShowApi] = useState(false);
  const [keys, setKeys] = useState({ openai: "", suno: "" });

  useEffect(() => {
    const p = localStorage.getItem("ked_projects_v2");
    const k = localStorage.getItem("ked_apis");
    if (p) setProjects(JSON.parse(p));
    if (k) setKeys(JSON.parse(k));
  }, []);

  useEffect(() => {
    if (projects.length > 0) {
      localStorage.setItem("ked_projects_v2", JSON.stringify(projects));
    }
  }, [projects]);

  const current = projects.find((p) => p.id === activeId);

  const createProject = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const item = {
      id: Date.now().toString(),
      title: title.trim(),
      date: new Date().toLocaleDateString("fr-FR"),
      song: {
        style: STYLES[0],
        mood: AMBIANCES[0],
        lyrics: "[Couplet 1]\nÉcris tes paroles ici...\n\n[Refrain]\nTon refrain ici...",
      },
      scenes: [{ id: 1, time: "0:00 - 0:30", visual: "Plan large au coucher du soleil." }],
      podcast: "Intro : Bienvenue...\n\nSujet principal : ",
      tasks: [
        { id: 1, text: "Valider les paroles", done: false },
        { id: 2, text: "Générer la musique IA", done: false },
        { id: 3, text: "Tourner le clip vidéo", done: false },
      ],
    };
    setProjects([item, ...projects]);
    setTitle("");
    setActiveId(item.id);
  };

  const update = (fn) => {
    setProjects(projects.map((p) => (p.id === activeId ? fn(p) : p)));
  };

  const promptText = current
    ? `Style: ${current.song.style}, Mood: ${current.song.mood}, Studio quality.\n\nLyrics:\n${current.song.lyrics}`
    : "";

  const copyPrompt = () => {
    navigator.clipboard.writeText(promptText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 pb-20">
      <header className="sticky top-0 z-20 bg-zinc-950/90 backdrop-blur border-b border-zinc-800 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {current && (
            <button onClick={() => setActiveId(null)} className="p-1.5 rounded-lg bg-zinc-900">
              <ChevronLeft className="w-5 h-5" />
            </button>
          )}
          <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center text-black font-bold">
            K
          </div>
          <div>
            <h1 className="font-bold text-base leading-none">KED MUSIC AI</h1>
            <span className="text-[11px] text-emerald-400">Studio v2.0</span>
          </div>
        </div>
        <button
          onClick={() => setShowApi(true)}
          className="p-2 rounded-xl bg-zinc-900 border border-zinc-800 text-xs flex items-center gap-1"
        >
          <Settings className="w-4 h-4" /> APIs
        </button>
      </header>

      {!current ? (
        <main className="max-w-xl mx-auto p-4 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3">
            <h2 className="text-lg font-semibold">Nouveau projet</h2>
            <form onSubmit={createProject} className="flex gap-2">
              <input
                type="text"
                placeholder="Nom de la chanson..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2.5 text-sm"
              />
              <button
                type="submit"
                className="bg-emerald-500 text-black font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-1"
              >
                <FolderPlus className="w-4 h-4" /> Créer
              </button>
            </form>
          </div>

          <div className="space-y-2.5">
            <h3 className="text-sm text-zinc-400">Tes projets ({projects.length})</h3>
            {projects.map((p) => (
              <div
                key={p.id}
                onClick={() => setActiveId(p.id)}
                className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex items-center justify-between cursor-pointer"
              >
                <div>
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-xs text-zinc-400">{p.song.style} • {p.date}</p>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    const next = projects.filter((x) => x.id !== p.id);
                    setProjects(next);
                    localStorage.setItem("ked_projects_v2", JSON.stringify(next));
                  }}
                  className="p-2 text-zinc-500 hover:text-red-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </main>
      ) : (
        <main className="max-w-xl mx-auto p-4 space-y-5">
          <h2 className="text-xl font-bold">{current.title}</h2>

          <div className="grid grid-cols-4 gap-1.5 bg-zinc-900 p-1 rounded-xl border border-zinc-800">
            {[
              { id: "chanson", label: "Chanson", icon: Music },
              { id: "video", label: "Vidéo", icon: Video },
              { id: "podcast", label: "Podcast", icon: Mic },
              { id: "plan", label: "Plan", icon: CheckSquare },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setTab(t.id)}
                  className={`py-2 rounded-lg text-xs flex flex-col items-center gap-1 ${
                    tab === t.id ? "bg-zinc-800 text-emerald-400" : "text-zinc-400"
                  }`}
                >
                  <Icon className="w-4 h-4" /> {t.label}
                </button>
              );
            })}
          </div>

          {tab === "chanson" && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={current.song.style}
                  onChange={(e) => update((p) => ({ ...p, song: { ...p.song, style: e.target.value } }))}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs"
                >
                  {STYLES.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
                <select
                  value={current.song.mood}
                  onChange={(e) => update((p) => ({ ...p, song: { ...p.song, mood: e.target.value } }))}
                  className="bg-zinc-900 border border-zinc-800 rounded-xl p-2.5 text-xs"
                >
                  {AMBIANCES.map((m) => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div className="flex gap-1.5">
                {["[Couplet]", "[Refrain]", "[Pont]"].map((tag) => (
                  <button
                    key={tag}
                    onClick={() =>
                      update((p) => ({
                        ...p,
                        song: { ...p.song, lyrics: p.song.lyrics + `\n\n${tag}\n` },
                      }))
                    }
                    className="text-xs bg-zinc-800 px-2.5 py-1 rounded text-emerald-400"
                  >
                    +{tag}
                  </button>
                ))}
              </div>

              <textarea
                rows={7}
                value={current.song.lyrics}
                onChange={(e) => update((p) => ({ ...p, song: { ...p.song, lyrics: e.target.value } }))}
                className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-sm"
              />

              <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
                    <Sparkles className="w-4 h-4" /> Prompt Suno / Udio
                  </span>
                  <button
                    onClick={copyPrompt}
                    className="bg-emerald-500 text-black text-xs font-semibold px-3 py-1 rounded-lg flex items-center gap-1"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? "Copié" : "Copier"}
                  </button>
                </div>
                <pre className="text-xs text-zinc-300 whitespace-pre-wrap bg-zinc-950 p-3 rounded-xl">
                  {promptText}
                </pre>
              </div>
            </div>
          )}

          {tab === "video" && (
            <div className="space-y-3">
              <button
                onClick={() =>
                  update((p) => ({
                    ...p,
                    scenes: [...p.scenes, { id: Date.now(), time: "0:30 - 1:00", visual: "" }],
