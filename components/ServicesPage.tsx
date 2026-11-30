"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { asset } from "@/lib/asset";
import InternalHero from "@/components/InternalHero";

const momentiMusica = [
  {
    titolo: "Cerimonia",
    sottotitolo: "Un accompagnamento elegante per il momento più emozionante",
    testo: "La musica della cerimonia crea l'atmosfera che accompagnerà il vostro ingresso e i momenti più significativi della giornata. Proponiamo soluzioni raffinate e coinvolgenti, adatte sia ai riti religiosi che alle cerimonie civili in location.",
    voci: [
      ["Violino", "sonorità eleganti e romantiche per un'atmosfera emozionante."],
      ["Organo o Pianoforte", "il grande classico della cerimonia, ideale per accompagnare ogni fase del rito."],
      ["Arpa", "uno strumento dal fascino unico, capace di creare un'atmosfera magica e suggestiva."],
      ["Cantante elegante", "interpretazioni raffinate dei brani più amati."],
      ["Cantante lirico", "performance di grande impatto e prestigio per rendere la cerimonia ancora più esclusiva."],
    ],
  },
  {
    titolo: "Aperitivo",
    sottotitolo: "Musica dal vivo per accogliere gli ospiti con stile",
    testo: "Durante l'aperitivo proponiamo un intrattenimento discreto e raffinato, perfetto per accompagnare i momenti di convivialità e favorire l'interazione tra gli invitati.",
    voci: [
      ["Pianoforte", "repertorio jazz, swing e bossa nova per un'eleganza senza tempo."],
      ["Violino", "reinterpretazioni moderne e sofisticate dei grandi classici."],
      ["Sax", "sonorità calde e coinvolgenti tra jazz, swing e bossa nova."],
      ["DJ Set", "selezione lounge e deep house per un'atmosfera contemporanea e ricercata."],
      ["Cantante", "performance lounge dal gusto internazionale."],
      ["Percussionista", "accompagna il DJ set aggiungendo ritmo ed energia in modo raffinato."],
    ],
  },
  {
    titolo: "Banchetto e Cena Spettacolo",
    sottotitolo: "Un intrattenimento coinvolgente che anima la festa",
    testo: "Durante il ricevimento la musica diventa protagonista, trasformando il banchetto in un'esperienza dinamica e coinvolgente. Un mix perfetto tra eleganza, divertimento e partecipazione degli ospiti.",
    voci: [
      ["Cantante", "coinvolge gli invitati con un repertorio vivace e adatto a tutte le età."],
      ["Sax", "performance energiche e coinvolgenti durante i momenti più festosi."],
      ["Violino", "spettacolo musicale moderno e d'impatto."],
      ["Percussionista", "ritmo, energia e interazione per una vera atmosfera di festa."],
    ],
  },
  {
    titolo: "Dopocena e Party",
    sottotitolo: "Il momento di scatenarsi in pista",
    testo: "Quando la cena termina, è il momento di trasformare il ricevimento in una vera e propria festa. Le nostre formule dopocena combinano DJ set e musicisti dal vivo per un'esperienza coinvolgente e spettacolare.",
    voci: [
      ["DJ Set", "una selezione musicale personalizzata per far ballare tutti gli ospiti."],
      ["Intrattenimento con DJ", "animazione e coinvolgimento per mantenere alta l'energia della serata."],
      ["Sax con DJ", "uno dei format più richiesti, capace di unire musica live e dance floor."],
      ["Violino con DJ", "elegante, moderno e sorprendente."],
      ["Percussionista con DJ", "performance ritmiche dal forte impatto scenico per una festa indimenticabile."],
    ],
  },
];

function MusicaSection() {
  return (
    <section id="musica" className="bg-[#111010] px-6 py-20 md:py-32">
      <div className="mx-auto max-w-5xl">
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" as const }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image src={asset("/images/service-music.jpg")} alt="Musica dal vivo al matrimonio" fill className="object-cover object-center" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.1 }}
          >
            <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.4em] text-[#C7B299]/60">Musica & DJ Set</p>
            <h2 className="font-display text-3xl font-light leading-snug text-[#F8E9D8] md:text-4xl">
              I nostri servizi musicali per il matrimonio
            </h2>
            <div className="my-6 h-px w-10 bg-[#C7B299]/30" />
            <p className="font-sans text-sm leading-8 tracking-wide text-[#F8E9D8]/50">
              Dalla cerimonia al dopocena, musicisti dal vivo e DJ scelti per ogni momento della giornata.
            </p>
          </motion.div>
        </div>

        <div className="mt-20 grid gap-x-16 gap-y-16 md:grid-cols-2">
          {momentiMusica.map((m, i) => (
            <motion.div
              key={m.titolo}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: "easeOut" as const, delay: (i % 2) * 0.1 }}
            >
              <p className="font-display text-sm italic text-[#C7B299]/70">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-1 font-display text-2xl font-light text-[#F8E9D8]">{m.titolo}</h3>
              <p className="mt-1 font-display text-base italic text-[#C7B299]">{m.sottotitolo}</p>
              <p className="mt-4 font-sans text-sm leading-7 tracking-wide text-[#F8E9D8]/50">{m.testo}</p>
              <ul className="mt-6 flex flex-col gap-3">
                {m.voci.map(([nome, desc]) => (
                  <li key={nome} className="flex items-start gap-3">
                    <span className="mt-2 h-px w-4 shrink-0 bg-[#C7B299]/40" />
                    <span className="font-sans text-[12px] leading-relaxed tracking-wide text-[#F8E9D8]/55">
                      <strong className="font-medium text-[#F8E9D8]/85">{nome}:</strong> {desc}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="mx-auto mt-20 max-w-2xl border-t border-[#C7B299]/20 pt-12 text-center"
        >
          <h3 className="font-display text-2xl font-light italic text-[#C7B299]">Dalla cerimonia al dopocena</h3>
          <p className="mt-4 font-sans text-sm leading-8 tracking-wide text-[#F8E9D8]/50">
            Possiamo accompagnare ogni fase dell&apos;evento con soluzioni musicali coordinate, creando un percorso sonoro coerente che rende il matrimonio un&apos;esperienza unica, elegante e perfettamente personalizzata.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

const services = [
  {
    id: "it",
    label: "Servizi IT",
    image: asset("/images/service-it.jpg"),
    headline: "La tecnologia che non si vede, ma si sente.",
    body: "Creiamo strumenti digitali eleganti per rendere il vostro matrimonio più connesso e condivisibile. Dal sito personalizzato alle foto istantanee in cloud, fino allo streaming live per chi è lontano.",
    items: ["Sito matrimonio personalizzato", "Partecipazioni digitali animate", "Cloud foto istantanee per gli ospiti", "QR code su ogni tavolo", "Mini-app evento con programma e mappa", "Streaming live per chi non può essere presente"],
  },
  {
    id: "foto",
    label: "Foto & Video",
    image: asset("/images/service-photo-video.jpg"),
    headline: "Immagini che raccontano, emozioni che restano.",
    body: "Un team di fotografi e videomaker con un occhio cinematografico e un approccio editoriale. Ogni scatto è scelto, ogni sequenza è costruita per emozionare — anche tra vent'anni.",
    items: ["Reportage fotografico full day", "Video cinematografico con colonna sonora originale", "Riprese con drone autorizzato", "Secondo fotografo e videografo", "Album fine-art stampato in Italia", "Consegna digitale con galleria privata"],
  },
  {
    id: "fiori",
    label: "Fiori & Décor",
    image: asset("/images/service-flowers.jpg"),
    headline: "L'atmosfera si costruisce anche con i fiori.",
    body: "I nostri floral designer creano scenografie floreali su misura, in perfetta armonia con la vostra storia e il vostro stile. Dall'arco della cerimonia alle centrotavola del ricevimento.",
    items: ["Arco floreale per cerimonia", "Centrotavola e tablescape", "Bouquet sposa e mise en place", "Addobbi navata e percorso", "Fiori all'occhiello per le giacche", "Scenografie personalizzate"],
  },
];

export default function ServicesPage() {
  return (
    <main className="bg-[#111010]">
      <InternalHero
        label="I nostri servizi"
        title="Quattro specialità,<br />un solo team."
        subtitle="Ogni servizio che offriamo è pensato in armonia con gli altri. Perché il vostro matrimonio sia perfetto in ogni sfumatura, senza compromessi."
        image="/images/service-music.jpg"
      />

      <MusicaSection />

      {/* Service sections */}
      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`px-6 py-20 md:py-32 ${i % 2 === 0 ? "bg-[#161616]" : "bg-[#111010]"}`}
        >
          <div className={`mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-20 ${i % 2 === 0 ? "md:[&>*:first-child]:order-2" : ""}`}>
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? 24 : -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" as const }}
              className="relative aspect-[4/3] overflow-hidden"
            >
              <Image
                src={s.image}
                alt={s.label}
                fill
                className="object-cover object-center"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" as const, delay: 0.1 }}
            >
              <p className="mb-3 font-sans text-[10px] uppercase tracking-[0.4em] text-[#C7B299]/60">{s.label}</p>
              <h2 className="font-display text-3xl font-light leading-snug text-[#F8E9D8] md:text-4xl">
                {s.headline}
              </h2>
              <div className="my-6 h-px w-10 bg-[#C7B299]/30" />
              <p className="font-sans text-sm leading-8 tracking-wide text-[#F8E9D8]/50">{s.body}</p>
              <ul className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {s.items.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-2 h-px w-4 shrink-0 bg-[#C7B299]/40" />
                    <span className="font-sans text-[11px] leading-relaxed tracking-wide text-[#F8E9D8]/55">{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </section>
      ))}

      {/* CTA */}
      <section className="px-6 py-24 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const }}
          className="font-display text-3xl font-light italic text-[#C7B299]"
        >
          Non avete trovato esattamente quello che cercate?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const, delay: 0.15 }}
          className="mt-4 font-sans text-sm leading-8 tracking-wide text-[#F8E9D8]/45"
        >
          Ogni proposta è costruita attorno a voi. Scriveteci e troviamo insieme la soluzione giusta.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: "easeOut" as const, delay: 0.2 }}
          className="mt-10"
        >
          <Link
            href="/contatti"
            className="inline-block bg-[#C7B299] px-10 py-4 font-sans text-[11px] uppercase tracking-[0.3em] text-[#111010] transition-opacity duration-300 hover:opacity-80"
          >
            Richiedi una proposta
          </Link>
        </motion.div>
      </section>
    </main>
  );
}
