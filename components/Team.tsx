"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";
import { asset } from "@/lib/asset";

type Persona = {
  nome: string;
  ruolo: string;
  area: string;
  racconto: string;
  /** foto in public/images/staff/, la prima è quella iniziale */
  foto: { src: string; credito?: string }[];
  /** nome utente senza @, vuoto se non c'è */
  instagram: string;
};

const team: Persona[] = [
  {
    nome: "Andrea",
    ruolo: "DJ",
    area: "Dall'aperitivo all'ultimo ballo",
    racconto:
      "C'è un momento, in ogni matrimonio, in cui gli ospiti smettono di guardarsi intorno e iniziano a ballare. Andrea lavora per quel momento. Lo prepara con gli sposi brano dopo brano e la sera lo costruisce leggendo la sala: quando alzare il ritmo, quando lasciare spazio al sax o al violino, quando far partire la canzone che tutti aspettano. All'aperitivo è lounge e deep house, discreta ed elegante. Dopo cena è festa, fino all'ultimo pezzo.",
    foto: [
      { src: "/images/staff/andrea.jpg" },
      { src: "/images/staff/andrea-2.jpg" },
      { src: "/images/staff/andrea-3.jpg" },
    ],
    instagram: "andreamollicone_dj",
  },
  {
    nome: "Danila",
    ruolo: "Cantante",
    area: "La voce della vostra giornata",
    racconto:
      "Una canzone sa dire quello che a volte le parole non riescono a dire. Per questo Danila sceglie ogni brano insieme agli sposi. In chiesa o in location accompagna l'ingresso e i momenti del rito con un'interpretazione intima e raffinata. All'aperitivo porta atmosfere lounge dal gusto internazionale. A cena coinvolge tutti, dai nonni agli amici, con un repertorio che fa cantare l'intera sala.",
    foto: [
      { src: "/images/staff/danila.jpg", credito: "Roberto Scorta" },
      { src: "/images/staff/danila-2.jpg" },
      { src: "/images/staff/danila-3.jpg" },
    ],
    instagram: "danila_da.ma",
  },
];

const DURATA = 5000;

/** Le foto si alternano da sole: quella che esce evapora (sfuma, si sfoca e sale), la nuova si condensa. */
function Foto({ p, ritardo }: { p: Persona; ritardo: number }) {
  const [attiva, setAttiva] = useState(0);
  const [rotte, setRotte] = useState<number[]>([]);
  const fermo = useReducedMotion();
  const foto = p.foto.filter((_, i) => !rotte.includes(i));

  useEffect(() => {
    if (fermo || foto.length < 2) return;
    let timer: ReturnType<typeof setInterval>;
    const avvio = setTimeout(() => {
      setAttiva((a) => (a + 1) % foto.length);
      timer = setInterval(() => setAttiva((a) => (a + 1) % foto.length), DURATA);
    }, DURATA + ritardo);
    return () => { clearTimeout(avvio); clearInterval(timer); };
  }, [fermo, foto.length, ritardo]);

  const corrente = foto[attiva % Math.max(foto.length, 1)];

  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-[#1A1A1A]">
      {foto.length === 0 ? (
        <div className="flex h-full items-center justify-center font-display text-7xl italic text-[#C7B299]/40">
          {p.nome.charAt(0)}
        </div>
      ) : (
        p.foto.map((f, i) => {
          if (rotte.includes(i)) return null;
          const visibile = f === corrente;
          return (
            <motion.div
              key={f.src}
              className="absolute inset-0"
              initial={false}
              animate={
                visibile
                  ? { opacity: 1, filter: "blur(0px)", scale: 1, y: 0 }
                  : { opacity: 0, filter: "blur(16px)", scale: 1.08, y: -18 }
              }
              transition={{ duration: 1.8, ease: [0.4, 0, 0.2, 1] }}
              style={{ zIndex: visibile ? 1 : 2 }}
              aria-hidden={!visibile}
            >
              <Image
                src={asset(f.src)}
                alt={`${p.nome}, ${p.ruolo} di Attimi`}
                fill
                sizes="(min-width: 768px) 40vw, 100vw"
                className="object-cover object-center"
                priority={i === 0}
                onError={() => setRotte((r) => [...r, i])}
              />
            </motion.div>
          );
        })
      )}
      {corrente?.credito && (
        <span className="absolute bottom-2 right-3 z-10 font-sans text-[9px] tracking-wider text-white/50">
          Foto © {corrente.credito}
        </span>
      )}
    </div>
  );
}

export default function Team() {
  return (
    <section id="team" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="mb-16"
        >
          <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.5em] text-[#C7B299]/50">Il team</p>
          <h2 className="font-display text-4xl font-light text-[#F8E9D8] md:text-5xl">Le persone dietro la musica</h2>
          <div className="mt-5 h-px w-12 bg-[#C7B299]/30" />
          <p className="mt-6 max-w-2xl font-sans text-sm leading-8 tracking-wide text-[#F8E9D8]/60">
            Le persone che conoscerete al primo incontro sono le stesse che saranno con voi quel giorno, dalla prima nota all&apos;ultimo ballo.
          </p>
        </motion.div>

        <div className="grid gap-16 md:grid-cols-2 md:gap-12">
          {team.map((p, i) => (
            <motion.article
              key={p.nome}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" as const, delay: i * 0.1 }}
              className="group flex flex-col gap-6"
            >
              <Foto p={p} ritardo={i * 2500} />
              <div>
                <p className="font-sans text-[10px] uppercase tracking-[0.4em] text-[#C7B299]/70">{p.ruolo}</p>
                <h3 className="mt-2 font-display text-3xl font-light text-[#F8E9D8]">{p.nome}</h3>
                <p className="mt-1 font-display text-base italic text-[#C7B299]">{p.area}</p>
                <p className="mt-4 font-sans text-sm leading-7 tracking-wide text-[#F8E9D8]/60">{p.racconto}</p>
                {p.instagram && (
                  <a
                    href={`https://instagram.com/${p.instagram}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-5 inline-flex items-center gap-2 border-b border-[#C7B299]/40 pb-1 font-sans text-[11px] uppercase tracking-[0.25em] text-[#C7B299] transition-colors hover:border-[#C7B299]"
                  >
                    @{p.instagram}
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
