import Link from "next/link";

export default function TelbatWebsite() {
  const images = {
    heroResidential: "/images/telbat-residence-securisee.png",
    technicianCCTV: "/images/telbat-technicien-camera.png",
    controlRoom: "/images/telbat-supervision-cctv.png",
    accessControl: "/images/telbat-controle-acces.png",
    electricalPanel: "/images/telbat-tableau-electrique.png",
  };

  const services = [
    "Vidéosurveillance CCTV",
    "Alarmes intrusion",
    "Contrôle d’accès",
    "Gestion des ouvrants",
    "Détection incendie",
    "Extinction incendie",
  ];

  const references = [
    "Banque mondiale à Kinshasa",
    "BCDC",
    "Agences Equity",
    "Bureau EUPOL à Goma",
    "Ambassade de Belgique",
    "Ambassade du Canada",
  ];

  const clientTypes = [
    "Résidences et villas",
    "Immeubles et bureaux",
    "Banques et institutions",
    "Sites industriels et chantiers",
  ];

  const differentiators = [
    "Expérience sur des sites critiques en RDC",
    "Ancien Directeur Technique chez Congo Surveillance",
    "Maîtrise complète : électricité du bâtiment + sécurité électronique",
    "Approche orientée fiabilité, continuité de service et lisibilité des installations",
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <img
              src="/logo-telbat.png"
              alt="Logo TELBAT"
              className="h-14 w-auto"
            />
            <div>
              <div className="text-2xl font-bold tracking-tight text-slate-950">
                TELBAT
              </div>
              <div className="text-sm text-slate-500">
                Toute l’électricité pour le bâtiment
              </div>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-700 md:flex">
            <a href="#services" className="hover:text-red-700">
              Services
            </a>
            <a href="#residences" className="hover:text-red-700">
              Résidences
            </a>
            <a href="#entreprises" className="hover:text-red-700">
              Entreprises
            </a>
            <a href="#references" className="hover:text-red-700">
              Références
            </a>
            <a href="#contact" className="hover:text-red-700">
              Contact
            </a>
          </nav>

          <a
            href="https://wa.me/243819779861"
            className="rounded-full bg-red-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-red-800"
          >
            Demander un devis
          </a>
        </div>
      </header>

      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6 py-4 text-sm text-slate-500">
          Accueil <span className="mx-2">/</span> Sécurité électronique{" "}
          <span className="mx-2">/</span> TELBAT
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <div className="mb-5 inline-flex rounded-full border border-red-200 bg-red-50 px-4 py-2 text-sm font-medium text-red-700">
            Sécurité électronique pour résidences, entreprises, chantiers et
            sites sensibles
          </div>

          <h1 className="max-w-4xl text-4xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
            Sécurité électronique en RDC pour résidences et entreprises :
            vidéosurveillance, alarme et contrôle d’accès
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-600">
            TELBAT est spécialisée dans la sécurité électronique en République
            Démocratique du Congo. Nous réalisons l’installation de systèmes de
            vidéosurveillance, alarmes intrusion, contrôle d’accès et sécurité
            incendie pour résidences, entreprises, chantiers et sites sensibles
            à Kinshasa et sur toute la RDC.
          </p>

          <p className="mt-4 max-w-3xl text-lg leading-8 text-slate-600">
            Intervention à Kinshasa et dans toute la République Démocratique du
            Congo. Devis gratuit sous 24h pour résidences, immeubles,
            commerces, entreprises et sites sensibles.
          </p>

          <div className="mt-6 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm leading-6 text-slate-700">
            <span className="font-semibold text-slate-950">
              Références majeures :
            </span>{" "}
            Banque mondiale à Kinshasa • BCDC • Equity • Ambassades
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="https://wa.me/243819779861"
              className="rounded-full bg-red-700 px-6 py-4 font-semibold text-white transition hover:bg-red-800"
            >
              Demander un devis gratuit sous 24h
            </a>
            <a
              href="tel:+243819779861"
              className="rounded-full border border-slate-300 px-6 py-4 font-semibold text-slate-900 transition hover:border-red-700 hover:text-red-700"
            >
              Appeler maintenant
            </a>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {[
              "Solutions pour villas, immeubles, entreprises et sites techniques",
              "Expertise issue de projets bancaires et institutionnels majeurs",
              "Intervention rapide sur toute la RDC",
              "Installations fiables, durables et adaptées au terrain",
            ].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-white px-4 py-4 text-sm leading-6 text-slate-700 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] bg-white shadow-xl ring-1 ring-slate-200">
          <img
            src={images.heroResidential}
            alt="Résidence moderne sécurisée avec caméra et contrôle d’accès"
            className="h-[520px] w-full object-cover"
          />
        </div>
      </section>

      <section className="border-y border-slate-200 bg-white py-10">
        <div className="mx-auto max-w-7xl px-6">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
            Ils nous font confiance
          </p>
          <div className="mt-6 grid gap-4 md:grid-cols-3 xl:grid-cols-6">
            {references.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-5 text-center text-sm font-medium text-slate-700"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Nos clients
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Des solutions adaptées à chaque environnement
            </h2>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {clientTypes.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-slate-200 bg-white px-5 py-6 text-center font-medium text-slate-800 shadow-sm"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="services" className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Services
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Une offre complète de sécurité électronique et d’électricité du
              bâtiment
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-600">
              TELBAT intervient sur les besoins résidentiels comme sur les
              installations techniques plus exigeantes, avec un niveau
              d’exécution orienté fiabilité et lisibilité.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <div
                key={service}
                className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 h-1.5 w-16 rounded-full bg-red-700" />
                <h3 className="text-xl font-semibold text-slate-950">
                  {service}
                </h3>
              </div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/videosurveillance-kinshasa"
              className="inline-block rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-900 transition hover:border-red-700 hover:text-red-700"
            >
              Voir notre offre vidéosurveillance à Kinshasa
            </Link>
          </div>
        </div>
      </section>

      <section id="residences" className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Résidences et villas
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Sécurité des résidences à Kinshasa
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Protégez votre maison, votre famille et vos biens avec des
              systèmes de vidéosurveillance, alarmes intrusion, interphonie et
              contrôle d’accès adaptés à votre environnement.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              TELBAT installe des solutions simples à utiliser, mais réellement
              efficaces pour surveiller les accès, détecter les intrusions et
              renforcer la tranquillité au quotidien.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-slate-200">
            <img
              src={images.technicianCCTV}
              alt="Technicien installant une caméra de sécurité sur une résidence"
              className="h-[460px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section id="entreprises" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-slate-200">
            <img
              src={images.controlRoom}
              alt="Salle de supervision CCTV et vidéosurveillance"
              className="h-[460px] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Entreprises et sites sensibles
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Sécurité des entreprises et sites sensibles
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Banques, bureaux, commerces, industries ou chantiers : TELBAT
              déploie des solutions de sécurité électronique fiables pour
              contrôler les accès, surveiller les activités et réduire les
              risques.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Nous concevons des architectures adaptées à vos flux, à vos
              contraintes d’exploitation et au niveau de criticité de votre
              site, avec une logique de supervision et de réaction plus rapide.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Contrôle d’accès et ouvrants
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Contrôler les entrées, automatiser les accès et sécuriser les
              points critiques
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Une bonne installation ne consiste pas seulement à poser un
              lecteur ou une motorisation. Elle doit permettre un accès
              maîtrisé, une circulation fluide et une meilleure traçabilité.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              TELBAT déploie des solutions adaptées aux résidences, immeubles,
              entreprises et sites industriels pour sécuriser portails, portes,
              barrières et zones réglementées.
            </p>
          </div>

          <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-slate-200">
            <img
              src={images.accessControl}
              alt="Contrôle d’accès par badge sur bâtiment professionnel"
              className="h-[460px] w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div className="overflow-hidden rounded-[2rem] shadow-xl ring-1 ring-slate-200">
            <img
              src={images.electricalPanel}
              alt="Technicien travaillant sur un tableau électrique"
              className="h-[460px] w-full object-cover"
            />
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Électricité du bâtiment
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Une base électrique fiable pour alimenter et sécuriser vos
              installations
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              Les systèmes de sécurité électronique ne valent rien s’ils
              reposent sur une alimentation instable, mal protégée ou mal
              exécutée. C’est là que beaucoup d’installations échouent.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              TELBAT associe la maîtrise de l’électricité du bâtiment et de la
              sécurité électronique pour concevoir des installations plus
              cohérentes, plus robustes et plus durables.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-slate-50 py-20">
        <div className="mx-auto grid max-w-7xl gap-14 px-6 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Pourquoi choisir TELBAT ?
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Une approche terrain, technique et orientée résultat
            </h2>
            <div className="mt-8 space-y-4">
              {differentiators.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-slate-200 bg-white px-5 py-5 text-slate-700 shadow-sm"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              À propos
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Une expertise terrain reconnue
            </h2>
            <p className="mt-6 text-lg leading-8 text-slate-600">
              TELBAT s’appuie sur l’expérience de Serge Mutuaya, ancien
              prescripteur et Directeur Technique chez Congo Surveillance
              pendant 5 ans, avec des réalisations sur les plus grandes
              institutions en RDC.
            </p>
            <p className="mt-4 text-lg leading-8 text-slate-600">
              Cette expérience permet à TELBAT de proposer des installations
              plus cohérentes, mieux pensées et adaptées aussi bien aux
              résidences qu’aux bâtiments professionnels et aux sites sensibles.
            </p>
          </div>
        </div>
      </section>

      <section id="references" className="bg-slate-950 py-20 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-400">
              Références et crédibilité
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Une expérience construite sur des projets exigeants en RDC
            </h2>
            <p className="mt-5 text-lg leading-8 text-slate-300">
              Serge Mutuaya a exercé comme prescripteur et directeur technique
              chez Congo Surveillance pendant 5 ans, avec des réalisations sur
              des sites bancaires, institutionnels et diplomatiques majeurs.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {references.map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-white/10 bg-white/5 px-5 py-5 text-slate-200"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-[1fr_420px] lg:items-start">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-red-700">
              Contact
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Parlons de votre projet
            </h2>
            <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Vous avez un besoin en sécurité électronique ? Contactez-nous pour
              une étude et un devis gratuit. TELBAT vous accompagne pour une
              résidence, un immeuble, un commerce, une entreprise ou un site
              technique.
            </p>
          </div>

          <div className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-sm">
            <div className="text-lg font-semibold text-slate-950">
              Contact direct
            </div>
            <div className="mt-6 space-y-4 text-slate-700">
              <a
                href="https://wa.me/243819779861"
                className="block rounded-full bg-red-700 px-5 py-4 text-center font-semibold text-white transition hover:bg-red-800"
              >
                WhatsApp : +243 819 779 861
              </a>
              <a
                href="tel:+243819779861"
                className="block rounded-full border border-slate-300 px-5 py-4 text-center font-semibold transition hover:border-red-700 hover:text-red-700"
              >
                Téléphone
              </a>
              <a
                href="mailto:ssoldanio@gmail.com"
                className="block rounded-full border border-slate-300 px-5 py-4 text-center font-semibold transition hover:border-red-700 hover:text-red-700"
              >
                ssoldanio@gmail.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-8 text-sm text-slate-500">
          © {new Date().getFullYear()} TELBAT — Toute l’électricité pour le
          bâtiment.
        </div>
      </footer>
    </div>
  );
}