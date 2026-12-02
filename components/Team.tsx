"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useState } from "react";
import { asset } from "@/lib/asset";

type Persona = {
  nome: string;
  ruolo: string;
  area: string;
  racconto: string;
  /** file in public/images/staff/ */
  foto: string;
  /** nome utente senza @, vuoto se non c'è */
  instagram: string;
};

const team: Persona[] = [
  {
    nome: "Andrea",
    ruolo: "DJ",
    area: "Aperitivo, dopocena e party",
    racconto:
      "Andrea cura la parte DJ di ogni evento Attimi: dalla selezione lounge e deep house dell'aperitivo fino al dopocena, quando la pista si accende. Costruisce la scaletta insieme agli sposi e la adatta in tempo reale agli ospiti, anche nei format live con sax, violino e percussioni.",
    foto: "/images/staff/andrea.jpg",
    instagram: "",
  },
  {
    nome: "Danila",
    ruolo: "Cantante",
    area: "Cerimonia, aperitivo e cena spettacolo",
    racconto:
      "Danila dà voce ai momenti più importanti della giornata: interpretazioni raffinate durante la cerimonia, atmosfere lounge all'aperitivo e un repertorio vivace che coinvolge tutti gli invitati durante la cena. Sceglie con gli sposi i brani che raccontano la loro storia.",
    foto: "/images/staff/danila.jpg",
    instagram: "",
  },
];

function Foto({ p }: { p: Persona }) {
  const [errore, setErrore] = useState(false);
  return (
    <div className="relative aspect-[4/5] overflow-hidden bg-[#1A1A1A]">
      {errore ? (
        <div className="flex h-full items-center justify-center font-display text-7xl italic text-[#C7B299]/40">
          {p.nome.charAt(0)}
        </div>
      ) : (
        <Image
          src={asset(p.foto)}
          alt={`${p.nome}, ${p.ruolo} di Attimi`}
          fill
          sizes="(min-width: 768px) 40vw, 100vw"
          className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
          onError={() => setErrore(true)}
        />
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
            Ogni area dell&apos;evento ha un responsabile che la segue dal primo incontro all&apos;ultimo brano della serata.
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
              <Foto p={p} />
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
