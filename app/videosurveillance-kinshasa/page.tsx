import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title:
    "Vidéosurveillance à Kinshasa | Installation caméra CCTV pour résidences et entreprises - TELBAT",
  description:
    "TELBAT installe des systèmes de vidéosurveillance à Kinshasa pour résidences, immeubles, commerces, entreprises et sites sensibles. Étude, installation, configuration et maintenance CCTV en RDC.",
  keywords: [
    "vidéosurveillance Kinshasa",
    "installation caméra Kinshasa",
    "CCTV Kinshasa",
    "caméra de surveillance Kinshasa",
    "sécurité électronique Kinshasa",
    "installation vidéosurveillance RDC",
    "caméra entreprise Kinshasa",
    "caméra maison Kinshasa",
  ],
  alternates: {
    canonical: "/videosurveillance-kinshasa",
  },
};

const benefits = [
  "Surveillance des accès, parkings, périmètres et zones sensibles",
  "Solutions adaptées aux résidences, immeubles, commerces et entreprises",
  "Caméras visibles ou discrètes selon le niveau de dissuasion recherché",
  "Configuration fiable pour visualisation locale et à distance",
];

const clientTypes = [
  "Villas et résidences privées",
  "Immeubles résidentiels",
  "Commerces et bureaux",
  "Banques et institutions",
  "Sites industriels et chantiers",
];

const useCases = [
  {
    title: "Vidéosurveillance pour maison à Kinshasa",
    text: "Protégez les accès, le portail, la cour, le parking et les zones extérieures avec des caméras adaptées à l’environnement résidentiel et aux besoins de votre famille.",
  },
  {
    title: "Caméras pour entreprises et bureaux",
    text: "Surveillez les flux, les entrées, les zones de stockage et les espaces sensibles afin d’améliorer la sécurité, la traçabilité et la réactivité en cas d’incident.",
  },
  {
    title: "CCTV pour sites techniques et sensibles",
    text: "Mettez en place une couverture vidéo cohérente pour les bâtiments critiques, les zones à accès limité et les sites nécessitant une supervision renforcée.",
  },
];

export default function VideosurveillanceKinshasaPage() {
  return (
    <main className="min-h-screen bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-4 text-sm text-slate-500">
          <Link href="/" className="hover:text-red-700">
            Accueil
          </Link>
          <span className="mx-2">/</span>
          <span>Vidéosurveillance à Kinshasa</span>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700">
            Installation de vidéosurveillance à Kinshasa
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Vidéosurveillance à Kinshasa pour résidences, entreprises et sites sensibles
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            TELBAT installe des systèmes de vidéosurveillance à Kinshasa pour
            protéger les résidences, immeubles, commerces, entreprises,
            chantiers et bâtiments sensibles. Nous concevons des solutions CCTV
            fiables, lisibles et adaptées au terrain.
          </p>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Notre approche couvre l’étude du site, le choix des caméras,
            l’implantation, la configuration, l’accès à distance et la
            maintenance pour garantir une surveillance utile, et pas seulement
            un effet visuel.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/243819779861"
              className="rounded-full bg-red-700 px-6 py-4 font-semibold text-white transition hover:bg-red-800"
            >
              Demander un devis gratuit
            </a>
            <a
              href="tel:+243819779861"
              className="rounded-full border border-slate-300 px-6 py-4 font-semibold text-slate-900 transition hover:border-red-700 hover:text-red-700"
            >
              Appeler maintenant
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-slate-200">
          <img
            src="/images/telbat-supervision-cctv.png"
            alt="Salle de supervision vidéosurveillance CCTV à Kinshasa"
            className="h-[520px] w-full object-cover"
          />
        </div>
      </section>

      <section className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {benefits.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-5 text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Pourquoi installer des caméras ?
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Une vidéosurveillance utile protège mieux qu’une installation mal pensée
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Une installation de vidéosurveillance à Kinshasa doit être pensée
              selon les accès, les angles morts, le niveau de risque, les
              habitudes d’usage et la qualité de l’alimentation électrique.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              TELBAT conçoit des systèmes de caméras de surveillance qui servent
              réellement à détecter, vérifier, dissuader et documenter les
              incidents, aussi bien pour une maison que pour une entreprise.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-slate-200">
            <img
              src="/images/telbat-technicien-camera.png"
              alt="Installation de caméra de surveillance sur une résidence à Kinshasa"
              className="h-[460px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
            Nos clients
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Des solutions CCTV adaptées à chaque type de site
          </h2>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {clientTypes.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-5 py-6 text-center font-medium text-slate-800"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
            Cas d’usage
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
            Où installer un système de vidéosurveillance à Kinshasa ?
          </h2>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {useCases.map((item) => (
              <div
                key={item.title}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm"
              >
                <div className="mb-4 h-1.5 w-16 rounded-full bg-red-700" />
                <h3 className="text-xl font-semibold text-slate-950">
                  {item.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-slate-200">
            <img
              src="/images/telbat-controle-acces.png"
              alt="Sécurité électronique et contrôle des accès pour entreprise à Kinshasa"
              className="h-[460px] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Expertise TELBAT
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Un installateur de vidéosurveillance qui comprend aussi l’électricité et la sécurité globale
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Une caméra seule ne résout rien si le site est mal pensé. TELBAT
              associe vidéosurveillance, intrusion, contrôle d’accès et
              électricité du bâtiment pour créer des installations cohérentes,
              robustes et durables.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Cette approche est directement issue de l’expérience de Serge
              Mutuaya sur des projets bancaires, institutionnels et diplomatiques
              en RDC.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-5xl px-6 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">
            Devis vidéosurveillance
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Besoin d’une installation de vidéosurveillance à Kinshasa ?
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-300">
            Contactez TELBAT pour une étude, un devis gratuit et une solution
            adaptée à votre résidence, votre immeuble, votre commerce ou votre
            entreprise.
          </p>

          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <a
              href="https://wa.me/243819779861"
              className="rounded-full bg-red-700 px-6 py-4 font-semibold text-white transition hover:bg-red-800"
            >
              WhatsApp : +243 819 779 861
            </a>
            <a
              href="tel:+243819779861"
              className="rounded-full border border-white/20 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Téléphone
            </a>
            <a
              href="mailto:ssoldanio@gmail.com"
              className="rounded-full border border-white/20 px-6 py-4 font-semibold text-white transition hover:bg-white/10"
            >
              Email
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}