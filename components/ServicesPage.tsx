"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { asset } from "@/lib/asset";
import InternalHero from "@/components/InternalHero";

const services = [
  {
    id: "musica",
    label: "Musica & DJ Set",
    image: asset("/images/service-music.jpg"),
    headline: "La colonna sonora perfetta per ogni momento.",
    body: "Dal corteo alla festa, ogni istante musicale è curato nei minimi dettagli. Scegliamo gli artisti, costruiamo la scaletta, gestiamo l'impianto: voi vi godete la musica.",
    items: ["Live band e quartetti d'archi", "DJ set con console professionale", "Impianto audio HD per cerimonia e ricevimento", "Luci base e uplighting", "MC e presentatore", "Musica di sottofondo personalizzata"],
  },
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

      {/* Service sections */}
      {services.map((s, i) => (
        <section
          key={s.id}
          id={s.id}
          className={`px-6 py-20 md:py-32 ${i % 2 === 0 ? "bg-[#111010]" : "bg-[#161616]"}`}
        >
          <div className={`mx-auto grid max-w-5xl items-center gap-12 md:grid-cols-2 md:gap-20 ${i % 2 !== 0 ? "md:[&>*:first-child]:order-2" : ""}`}>
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: i % 2 === 0 ? -24 : 24 }}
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
