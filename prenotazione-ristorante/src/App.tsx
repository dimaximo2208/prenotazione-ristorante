import { useState, type ChangeEvent, type FormEvent } from "react";

type Piatto = [nome: string, prezzo: number];
type Prenotazione = Record<"data" | "ora" | "persone" | "nome" | "tel", string>;

// Dati del ristorante: cambia qui per adattarlo a ogni cliente
const R = {
  nome: "Osteria del Pozzo",
  claim: "Cucina di casa, pasta tirata a mano e una tavola che ti aspetta.",
  indirizzo: "Via del Pozzo 12, Firenze",
  email: "info@osteriadelpozzo.example",
  telefono: "055 000 0000",
  orari: "Da martedì a domenica, 12:30–14:30 e 19:30–22:30",
  turni: ["12:30", "13:30", "19:30", "20:30", "21:30"],
  menu: [
    ["Antipasti", [["Crostini della casa", 8], ["Tagliere di salumi e pecorino", 14]]],
    ["Primi", [["Pappardelle al cinghiale", 14], ["Ravioli burro e salvia", 12]]],
    ["Secondi", [["Peposo con fagioli", 18], ["Tagliata al rosmarino", 20]]],
    ["Dolci", [["Cantucci e vin santo", 7], ["Torta della nonna", 6]]],
  ] as [categoria: string, piatti: Piatto[]][],
};

// Foto Unsplash: sostituiscile con quelle del cliente
const foto = (id: string, w = 800) => `https://unsplash.com/photos/${id}/download?force=true&w=${w}`;
const GALLERIA = [
  ["nnKA52s-6mg", "Pasta servita su un tavolo di legno"],
  ["-zcILE8jS0M", "Cena a lume di candela"],
  ["j0dAs1yodko", "Sala del ristorante con luci calde"],
];

const oggi = () => {
  const d = new Date();
  d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
  return d.toISOString().slice(0, 10);
};

export default function App() {
  const vuoto: Prenotazione = { data: "", ora: "", persone: "2", nome: "", tel: "" };
  const [f, setF] = useState(vuoto);
  const [errore, setErrore] = useState("");
  const [fatta, setFatta] = useState<Prenotazione | null>(null);
  const set = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF({ ...f, [e.target.name]: e.target.value });

  const invia = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // getDay() === 1 è lunedì, giorno di chiusura
    if (new Date(f.data + "T12:00").getDay() === 1)
      return setErrore("Il lunedì siamo chiusi: scegli un altro giorno.");
    if (new Date(`${f.data}T${f.ora}`) < new Date())
      return setErrore("Questo orario è già passato: scegline un altro.");
    setErrore("");
    setFatta(f); // Demo: qui andrà la chiamata al tuo backend
  };

  return (
    <>
      <style>{css}</style>

      <nav>
        <strong>{R.nome}</strong>
        <a href="#menu">Menù</a>
        <a href="#prenota">Prenota</a>
        <a href="#contatti">Contatti</a>
      </nav>

      <header style={{ backgroundImage: `linear-gradient(90deg, rgba(16,32,22,.88), rgba(16,32,22,.35)), url("${foto("e4B5AvA7Jqo", 1800)}")` }}>
        <h1>{R.nome}</h1>
        <p>{R.claim}</p>
        <a className="btn" href="#prenota">Prenota un tavolo</a>
      </header>

      <main>
        <div className="galleria">
          {GALLERIA.map(([id, alt]) => (
            <img key={id} src={foto(id)} alt={alt} loading="lazy" />
          ))}
        </div>

        <section id="menu">
          <h2>Il menù</h2>
          <div className="menu">
            {R.menu.map(([cat, piatti]) => (
              <div key={cat}>
                <h3>{cat}</h3>
                {piatti.map(([p, prezzo]) => (
                  <p className="piatto" key={p}>
                    <span>{p}</span><i /><span>{prezzo} €</span>
                  </p>
                ))}
              </div>
            ))}
          </div>
        </section>

        <section id="prenota">
          <h2>Prenota un tavolo</h2>
          {fatta ? (
            <div className="scheda" role="status">
              <h3>Ti aspettiamo, {fatta.nome}</h3>
              <p>
                Tavolo per {fatta.persone}, il {fatta.data.split("-").reverse().join("/")} alle {fatta.ora}.
              </p>
              <p><small>Versione dimostrativa: la prenotazione non viene inviata.</small></p>
              <button className="btn" onClick={() => { setFatta(null); setF(vuoto); }}>
                Nuova prenotazione
              </button>
            </div>
          ) : (
            <form className="scheda" onSubmit={invia}>
              <label>Giorno
                <input type="date" name="data" min={oggi()} value={f.data} onChange={set} required />
              </label>
              <label>Orario
                <select name="ora" value={f.ora} onChange={set} required>
                  <option value="">Scegli</option>
                  {R.turni.map((t) => <option key={t}>{t}</option>)}
                </select>
              </label>
              <label>Persone
                <input type="number" name="persone" min="1" max="12" value={f.persone} onChange={set} required />
              </label>
              <label>Nome
                <input name="nome" autoComplete="name" value={f.nome} onChange={set} required />
              </label>
              <label className="largo">Telefono
                <input type="tel" name="tel" autoComplete="tel" value={f.tel} onChange={set} required />
              </label>
              {errore && <p className="largo errore" role="alert">{errore}</p>}
              <button className="btn largo">Prenota il tavolo</button>
            </form>
          )}
        </section>

        <section id="contatti">
          <h2>Dove siamo</h2>
          <div className="contatti">
            <address>
              <h3>Indirizzo</h3>
              <p>{R.indirizzo}</p>
              <h3>Orari</h3>
              <p>{R.orari}</p>
              <h3>Contatti</h3>
              <p><a href={`tel:${R.telefono.replace(/\s/g, "")}`}>{R.telefono}</a></p>
              <p><a href={`mailto:${R.email}`}>{R.email}</a></p>
              <a className="btn" target="_blank" rel="noreferrer"
                href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(R.indirizzo)}`}>
                Indicazioni stradali
              </a>
            </address>
            <iframe title="Mappa del ristorante" loading="lazy"
              src={`https://www.google.com/maps?q=${encodeURIComponent(R.indirizzo)}&output=embed`} />
          </div>
        </section>
      </main>

      <footer>
        <p>{R.nome}, {R.indirizzo}</p>
      </footer>
    </>
  );
}

const css = `
@import url('https://fonts.googleapis.com/css2?family=Karla:wght@400;700&family=Young+Serif&display=swap');
:root { color-scheme: light; --verde:#1f3d2b; --carta:#f7f8f4; --vino:#7a1e3a; --burro:#f2c14e; --testo:#1d241f; }
* { box-sizing: border-box; margin: 0; padding: 0; }
html { scroll-behavior: smooth; }
body { display: block; background: var(--carta); color: var(--testo); font: 17px/1.6 Karla, sans-serif; }
#root { width: 100%; max-width: none; margin: 0; text-align: left; border: 0; }
h1, h2, h3 { font-family: 'Young Serif', serif; font-weight: 400; line-height: 1.15; color: inherit; }
a { color: inherit; }
nav { position: sticky; top: 0; z-index: 2; display: flex; gap: 24px; padding: 16px 6vw; background: var(--verde); color: var(--carta); }
nav strong { margin-right: auto; }
header { background: var(--verde) center / cover no-repeat; color: var(--carta); min-height: 78vh; display: flex; flex-direction: column; justify-content: center; align-items: flex-start; padding: 80px 6vw; border-bottom: 14px solid var(--burro); }
header h1 { font-size: clamp(3rem, 11vw, 8rem); margin: 0; max-width: 9ch; letter-spacing: -.02em; }
header p { font-size: 1.25rem; max-width: 34ch; margin: 24px 0 32px; }
.btn { display: inline-block; background: var(--vino); color: #fff; border: 0; border-radius: 4px; padding: 14px 28px; font: 700 1rem Karla, sans-serif; text-decoration: none; cursor: pointer; }
.btn:hover { filter: brightness(1.15); }
:focus-visible { outline: 3px solid var(--burro); outline-offset: 2px; }
section { scroll-margin-top: 56px; }
.galleria { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(260px, 100%), 1fr)); gap: 16px; max-width: 1200px; margin: 0 auto; padding: 56px 24px 0; }
.galleria img { width: 100%; aspect-ratio: 4 / 5; object-fit: cover; border-radius: 200px 200px 4px 4px; background: var(--verde); }
section { max-width: 920px; margin: 0 auto; padding: 72px 24px; }
h2 { font-size: 2.4rem; margin-bottom: 32px; }
h3 { font-size: 1.35rem; color: var(--vino); margin-bottom: 12px; }
.menu { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(340px, 100%), 1fr)); gap: 40px 56px; }
.piatto { display: flex; align-items: baseline; gap: 8px; margin-bottom: 8px; }
.piatto i { flex: 1; border-bottom: 2px dotted #9aa59d; }
.scheda { display: grid; grid-template-columns: 1fr 1fr; gap: 20px; background: #fff; padding: 32px; border: 2px solid var(--verde); box-shadow: 10px 10px 0 var(--burro); }
div.scheda { display: block; } div.scheda p { margin-bottom: 16px; }
label { display: grid; gap: 6px; font-weight: 700; min-width: 0; }
input, select { width: 100%; padding: 12px; font: inherit; background: #fff; color: var(--testo); border: 1px solid #8b958e; border-radius: 4px; }
.largo { grid-column: 1 / -1; }
.errore { color: var(--vino); font-weight: 700; }
.contatti { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(320px, 100%), 1fr)); gap: 32px; }
address { font-style: normal; }
address p { margin-bottom: 4px; }
address h3 { margin-top: 20px; margin-bottom: 4px; }
address h3:first-child { margin-top: 0; }
address .btn { margin-top: 24px; }
iframe { width: 100%; height: 100%; min-height: 360px; border: 2px solid var(--verde); }
footer { background: var(--verde); color: var(--carta); padding: 48px 6vw; }
@media (max-width: 560px) { .scheda { grid-template-columns: 1fr; padding: 20px; } }
@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }
`;
