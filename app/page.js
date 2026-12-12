"use client";
import React, { useState, useEffect, useRef } from "react";

const TEMPLATES = {
  "Français": "[Couplet 1]\nSous les étoiles je pense à toi\nChaque mot résonne en moi\n\n[Refrain]\nViens danser, laisse parler ton cœur\nAvec toi j'oublie toutes mes peurs",
  "Lingala": "[Couplet 1]\nMotema na ngai ezali kobeta pona yo\nBolingo na biso eleki nioso\n\n[Refrain]\nYaka tobina, bolingo ya solo\nYo nde étoile na ngai lelo",
  "Mix FR-Lingala": "[Couplet 1]\nSous les lumières je cherche ton regard\nMotema na ngai eza ya yo ce soir\n\n[Refrain]\nViens on s'envole, yaka tobina lelo\nRythme ya motema, fais monter le tempo",
  "Anglais": "[Verse 1]\nLate night vibes when you cross my mind\nEvery moment with you feels so right\n\n[Chorus]\nDance with me now, let the music play\nYou are my melody night and day"
};

const CHORDS = [
  [220.0, 261.63, 329.63],
  [174.61, 220.0, 261.63],
  [130.81, 164.81, 196.0],
  [196.0, 246.94, 293.66],
];

export default function KedMusicAI() {
  const [projects, setProjects] = useState([]);
  const [id, setId] = useState(null);
  const [tab, setTab] = useState("chanson");
  const [title, setTitle] = useState("");
  const [lang, setLang] = useState("Mix FR-Lingala");
  const [bpm, setBpm] = useState(98);
  const [playing, setPlaying] = useState(false);
  const [audioFile, setAudioFile] = useState(null);
  const [copied, setCopied] = useState(false);
  const stepRef = useRef(0);

  useEffect(() => {
    const s = localStorage.getItem("ked_v2");
    if (s) setProjects(JSON.parse(s));
  }, []);

  useEffect(() => {
    if (!playing) return;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    stepRef.current = 0;
    const playStep = () => {
      const step = stepRef.current % 16;
      const now = ctx.currentTime;
      if (step % 4 === 0 || step % 8 === 3 || step % 8 === 6) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "triangle";
        osc.frequency.setValueAtTime(step % 4 === 0 ? 120 : 350, now);
        osc.frequency.exponentialRampToValueAtTime(40, now + 0.14);
        gain.gain.setValueAtTime(0.4, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.14);
      }
      if (step % 4 === 0) {
        const chord = CHORDS[Math.floor(step / 4) % 4];
        chord.forEach((freq) => {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(freq, now);
          gain.gain.setValueAtTime(0.12, now);
          gain.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
          osc.connect(gain);
          gain.connect(ctx.destination);
          osc.start(now);
          osc.stop(now + 0.8);
        });
      }
      stepRef.current += 1;
    };
    playStep();
    const timer = setInterval(playStep, ((60 / bpm) / 2) * 1000);
    return () => { clearInterval(timer); ctx.close(); };
  }, [playing, bpm]);

  const save = (list) => { setProjects(list); localStorage.setItem("ked_v2", JSON.stringify(list)); };
  const cur = projects.find((p) => p.id === id);

  const add = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    const item = { id: Date.now().toString(), title: title.trim(), style: "Afro-Love / Zouk", mood: "Romantique & Doux", lyrics: TEMPLATES["Mix FR-Lingala"], video: "Scène 1 (0:00 - 0:30) : Plan large au coucher du soleil.", podcast: "Intro : Bienvenue..." };
    save([item, ...projects]);
    setTitle("");
    setId(item.id);
  };

  const edit = (fields) => save(projects.map((p) => (p.id === id ? { ...p, ...fields } :   const prompt = cur ? `Style: ${cur.style}, Mood: ${cur.mood}, ${bpm} BPM, Studio quality.\n\nLyrics:\n${cur.lyrics}` : "";

  const shareText = () => {
    const txt = `🎵 ${cur.title} (${cur.style})\n\n${cur.lyrics}`;
    if (navigator.share) {
      navigator.share({ title: cur.title, text: txt });
    } else {
      navigator.clipboard.writeText(txt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 p-4 pb-20">
      <header className="max-w-xl mx-auto flex items-center justify-between border-b border-zinc-800 pb-4 mb-5">
        <div className="flex items-center gap-3">
          {cur && (
            <button onClick={() => { setPlaying(false); setId(null); }} className="px-3 py-1 rounded-lg bg-zinc-900 text-sm">
              ← Retour
            </button>
          )}
          <div className="w-8 h-8 rounded-xl bg-emerald-500 flex items-center justify-center text-black font-bold">K</div>
          <div>
            <h1 className="font-bold text-base leading-none">KED MUSIC AI</h1>
            <span className="text-xs text-emerald-400">Studio v2.2 • Audio & Beats</span>
          </div>
        </div>
      </header>

      {!cur ? (
        <main className="max-w-xl mx-auto space-y-6">
          <form onSubmit={add} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex gap-2">
            <input type="text" placeholder="Titre de la chanson..." value={title} onChange={(e) => setTitle(e.target.value)} className="flex-1 bg-zinc-950 border border-zinc-800 rounded-xl px-3 py-2 text-sm" />
            <button type="submit" className="bg-emerald-500 text-black font-semibold px-4 py-2 rounded-xl text-sm">+ Créer</button>
          </form>

          <div className="space-y-2">
            {projects.map((p) => (
              <div key={p.id} onClick={() => setId(p.id)} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 flex justify-between items-center cursor-pointer">
                <div>
                  <h4 className="font-semibold">{p.title}</h4>
                  <p className="text-xs text-zinc-400">{p.style}</p>
                </div>
                <button onClick={(e) => { e.stopPropagation(); save(projects.filter((x) => x.id !== p.id)); }} className="text-xs text-red-400">
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        </main>
      ) : (
        <main className="max-w-xl mx-auto space-y-4">
          <div className="flex justify-between items-center">
            <h2 className="text-xl font-bold truncate">{cur.title}</h2>
            <button onClick={shareText} className="bg-zinc-800 text-emerald-400 text-xs px-3 py-1.5 rounded-xl">
              Partager
            </button>
          </div>

          <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-3 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-xs font-semibold text-emerald-400">🎹 Instru IA :</span>
                <input type="number" value={bpm} onChange={(e) => setBpm(Number(e.target.value) || 98)} className="w-14 bg-zinc-950 border border-zinc-800 rounded px-1.5 py-1 text-xs text-center" />
                <span className="text-xs text-zinc-400">BPM</span>
              </div>
              <button onClick={() => setPlaying(!playing)} className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${playing ? "bg-red-500 text-white" : "bg-emerald-500 text-black"}`}>
                {playing ? "⏹ Stop" : "▶️ Jouer Instru"}
              </button>
            </div>

            <div className="border-t border-zinc-800 pt-2.5 space-y-2">
              <label className="text-xs text-zinc-400 block">🎧 Importer un audio (MP3 / M4A) :</label>
              <input type="file" accept="audio/*" onChange={(e) => e.target.files?.[0] && setAudioFile(URL.createObjectURL(e.target.files[0]))} className="text-xs text-zinc-300 w-full" />
              {audioFile && <audio controls src={audioFile} className="w-full h-9 mt-1" />}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 bg-zinc-900 p-1 rounded-xl">
            {["chanson", "video", "podcast"].map((t) => (
              <button key={t} onClick={() => setTab(t)} className={`py-2 rounded-lg text-xs font-semibold uppercase ${tab === t ? "bg-zinc-800 text-emerald-400" : "text-zinc-400"}`}>
                {t}
              </button>
            ))}
          </div>

          {tab === "chanson" && (
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <select value={cur.style} onChange={(e) => edit({ style: e.target.value })} className="bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-xs">
                  {["Afro-Love / Zouk", "Rumba Congolaise", "Amapiano", "Rap / Drill", "R&B", "Gospel"].map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
                <select value={cur.mood} onChange={(e) => edit({ mood: e.target.value })} className="bg-zinc-900 border border-zinc-800 rounded-xl p-2 text-xs">
                  {["Romantique & Doux", "Dansant & Énergique", "Mélancolique", "Festif"].map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </div>

              <div className="flex gap-2 items-center bg-zinc-900 p-2 rounded-xl border border-zinc-800">
                <select value={lang} onChange={(e) => setLang(e.target.value)} className="bg-zinc-950 border border-zinc-800 rounded-lg p-1.5 text-xs flex-1">
                  {Object.keys(TEMPLATES).map((l) => <option key={l} value={l}>{l}</option>)}
                </select>
                <button onClick={() => edit({ lyrics: TEMPLATES[lang] })} className="bg-emerald-500 text-black text-xs font-semibold px-3 py-1.5 rounded-lg">
                  ✨ Générer paroles
                </button>
              </div>

              <textarea rows={7} value={cur.lyrics} onChange={(e) => edit({ lyrics: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-sm" />

              <div className="bg-zinc-900 border border-emerald-500/30 rounded-2xl p-3 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-xs font-semibold text-emerald-400">Prompt Suno / Udio</span>
                  <button onClick={() => { navigator.clipboard.writeText(prompt); setCopied(true); setTimeout(() => setCopied(false), 2000); }} className="bg-emerald-500 text-black text-xs font-semibold px-3 py-1 rounded-lg">
                    {copied ? "Copié !" : "Copier"}
                  </button>
                </div>
                <pre className="text-xs text-zinc-300 whitespace-pre-wrap bg-zinc-950 p-2 rounded-xl">{prompt}</pre>
              </div>
            </div>
          )}

          {tab === "video" && <textarea rows={8} value={cur.video} onChange={(e) => edit({ video: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-sm" />}
          {tab === "podcast" && <textarea rows={8} value={cur.podcast} onChange={(e) => edit({ podcast: e.target.value })} className="w-full bg-zinc-900 border border-zinc-800 rounded-xl p-3 text-sm" />}
        </main>
      )}
    </div>
  );
}
 
