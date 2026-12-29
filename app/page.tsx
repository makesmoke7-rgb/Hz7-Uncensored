 "use client";

import { useState } from "react";

const styles = ["Realista", "Cinema", "Anime", "Ilustração", "3D", "Editorial"];
const ratios = ["1:1", "3:2", "2:3", "16:9", "9:16"];

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [style, setStyle] = useState("Realista");
  const [ratio, setRatio] = useState("1:1");
  const [busy, setBusy] = useState(false);
  const [image, setImage] = useState("");
  const [error, setError] = useState("");

  async function generate() {
    setError("");
    setImage("");
    if (prompt.trim().length < 4) {
      setError("Escreva uma descrição um pouco mais completa.");
      return;
    }
    setBusy(true);
    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: prompt.trim(), style, ratio })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Não foi possível gerar a imagem.");
      setImage(data.image);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Ocorreu um erro inesperado.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="shell">
      <header className="topbar">
        <a className="brand" href="#"><span className="brand-mark">H7</span><span>HZ7 <b>UNCENSORED</b></span></a>
        <span className="status"><i /> IMAGE STUDIO</span>
      </header>

      <section className="hero">
        <div className="eyebrow">AI CREATIVE WORKSPACE <span>✦</span></div>
        <h1>Transforme ideias<br /><em>em imagens.</em></h1>
        <p>Um espaço criativo para explorar conceitos, estilos e composições visuais com inteligência artificial.</p>
      </section>

      <section className="workspace">
        <div className="panel controls">
          <div className="panel-heading"><div><span className="step">01</span><h2>Descreva sua ideia</h2></div><span className="tiny-label">PROMPT</span></div>
          <label htmlFor="prompt">O que você quer criar?</label>
          <textarea id="prompt" value={prompt} onChange={e => setPrompt(e.target.value)} maxLength={1800}
            placeholder="Descreva a cena, os elementos, a iluminação, o enquadramento e os detalhes que você imaginou..." />
          <div className="counter">{prompt.length}/1800</div>

          <div className="panel-heading sub"><div><span className="step">02</span><h2>Estilo visual</h2></div></div>
          <div className="chips">{styles.map(s => <button key={s} onClick={() => setStyle(s)} className={style === s ? "chip selected" : "chip"}>{s}</button>)}</div>

          <div className="panel-heading sub"><div><span className="step">03</span><h2>Proporção</h2></div></div>
          <div className="chips ratios">{ratios.map(r => <button key={r} onClick={() => setRatio(r)} className={ratio === r ? "chip selected" : "chip"}>{r}</button>)}</div>

          <button className="generate" disabled={busy} onClick={generate}>
            {busy ? <><span className="spinner" /> GERANDO IMAGEM...</> : <>✦ &nbsp; GERAR IMAGEM <span>↗</span></>}
          </button>
          <p className="fineprint">Use descrições originais e respeite a segurança e os direitos de outras pessoas.</p>
          {error && <div className="error" role="alert">{error}</div>}
        </div>

        <div className="panel preview">
          <div className="panel-heading"><div><span className="step">04</span><h2>Resultado</h2></div><span className="tiny-label">PREVIEW</span></div>
          <div className="canvas">
            {image ? <img src={image} alt="Imagem gerada por IA" /> : busy ? <div className="loading"><span className="loader" /><b>CRIANDO SUA IMAGEM</b><small>Isso pode levar alguns instantes.</small></div> : <div className="empty"><div className="spark">✧</div><b>Sua próxima criação começa aqui.</b><span>O resultado aparecerá nesta área.</span></div>}
          </div>
          {image && <a className="download" href={image} download="hz7-image.png">↓ &nbsp; SALVAR IMAGEM</a>}
          <div className="preview-foot"><span>HZ7 GENERATIVE ENGINE</span><span>READY TO CREATE</span></div>
        </div>
      </section>
      <footer><span>© 2026 HZ7 STUDIO</span><span>CRIATIVIDADE COM RESPONSABILIDADE.</span></footer>
    </main>
  );
}
