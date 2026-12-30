import { useRef, useState, type ReactNode } from "react";
import { FaLinkedinIn, FaGithub, FaCode, FaGlobe, FaImage, FaPhone, FaEnvelope } from "react-icons/fa";

function ProjectCard({ icon, title, text, images, link }: { icon: ReactNode; title: string; text: string; images: string[]; link?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  const scroll = (dir: number) => {
    const el = ref.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  const onScroll = () => {
    const el = ref.current;
    if (el) setActive(Math.round(el.scrollLeft / el.clientWidth));
  };

  return (
    <div className="grid lg:grid-cols-[1fr_2fr] gap-6 bg-base-200 border border-base-300 rounded-3xl p-4 md:p-6 mt-8">
      <div className="flex flex-col justify-center">
        <div className="flex items-center gap-3">
          <span className="p-3 rounded-xl bg-base-300 text-primary text-xl shrink-0">{icon}</span>
          <h3 className="text-lg md:text-2xl font-bold">{title}</h3>
        </div>
        <p className="mt-3 opacity-80 text-sm md:text-base">{text}</p>
        {link && (
          <a href={link} target="_blank" rel="noreferrer" className="btn btn-outline btn-primary btn-sm rounded-full mt-4 w-fit">Voir le projet →</a>
        )}
      </div>

      <div className="min-w-0">
        <div className="flex items-center gap-1 md:gap-3">
          <button onClick={() => scroll(-1)} className="btn btn-circle btn-xs md:btn-sm">❮</button>
          <div ref={ref} onScroll={onScroll} className="carousel flex-1 min-w-0 rounded-2xl">
            {images.map((src) => (
              <div key={src} className="carousel-item w-full">
                <img src={src} alt={title} className="w-full h-48 md:h-64 object-contain" />
              </div>
            ))}
          </div>
          <button onClick={() => scroll(1)} className="btn btn-circle btn-xs md:btn-sm">❯</button>
        </div>
        <div className="flex justify-center gap-2 mt-3">
          {images.map((src, i) => (
            <span key={src} className={`w-2 h-2 rounded-full ${i === active ? "bg-primary" : "bg-base-content/30"}`} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <div className="navbar bg-base-200 rounded-full mx-auto mt-4 w-11/12 px-4 md:px-6 relative z-50">
        <div className="navbar-start">
          <div className="dropdown lg:hidden">
            <div tabIndex={0} role="button" className="btn btn-ghost btn-circle">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </div>
            <ul tabIndex={0} className="menu menu-sm dropdown-content bg-base-200 rounded-box z-50 mt-3 w-52 p-2 shadow">
              <li><a href="#accueil">Accueil</a></li>
              <li><a href="#projets">Mes projets</a></li>
              <li><a href="#apropos">À propos</a></li>
              <li><a href="#contact">Contact</a></li>
              <li><a>Télécharger mon CV</a></li>
            </ul>
          </div>
          <span className="text-2xl font-bold ml-2 lg:ml-0">NB</span>
        </div>
        <ul className="navbar-center menu menu-horizontal gap-2 hidden lg:flex">
          <li><a href="#accueil">Accueil</a></li>
          <li><a href="#projets">Mes projets</a></li>
          <li><a href="#apropos">À propos</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
        <div className="navbar-end hidden lg:flex">
          <a href="/public\Mon cv 2027.pdf" target="_blank" rel="noreferrer" className="btn btn-outline btn-primary rounded-full">Télécharger mon CV</a>
        </div>
      </div>

      <section id="accueil" className="relative flex flex-col lg:flex-row items-center justify-between gap-10 px-6 md:px-16 py-12 md:py-20 pb-24">
        <div className="max-w-xl">
          <div className="badge badge-outline mb-4">Portfolio</div>
          <h1 className="text-4xl md:text-6xl font-bold">
            Bonjour, je suis <span className="text-primary">Nathanaël BOUMENGE</span>
          </h1>
          <p className="mt-6 text-base md:text-lg opacity-80">
            Étudiant en BUT MMI, passionné par le numérique, le design et le développement web.
          </p>
          <a className="btn btn-primary btn-lg rounded-full mt-8">Télécharger mon CV</a>
          <div className="flex gap-3 mt-8">
            <a href="https://www.linkedin.com/in/nathanael-jora-boumengue/" target="_blank" rel="noreferrer" className="btn btn-circle btn-outline"><FaLinkedinIn /></a>
            <a href="https://github.com/boumenguejora-cell" target="_blank" rel="noreferrer" className="btn btn-circle btn-outline"><FaGithub /></a>
          </div>
        </div>
        <img src="/photo.png" alt="Ma photo" className="h-64 lg:h-96 max-w-full object-cover rounded-3xl" />
        <a href="#projets" className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-sm opacity-70">
          <span className="btn btn-circle btn-outline btn-sm">↓</span>
          Défiler pour découvrir
        </a>
      </section>

      <section id="projets" className="px-6 md:px-16 py-12 md:py-20">
        <h2 className="text-4xl md:text-5xl font-bold text-center">
          Mes <span className="text-primary">projets</span>
        </h2>
        <p className="text-center mt-4 opacity-80">
          Découvrez quelques-unes de mes réalisations et travaux personnels.
        </p>

        <ProjectCard
          icon={<FaCode />}
          title="Conception d'un site web avec une source de données"
          text="à partir d'un code fourni, j'ai modélisé la base de données MySQL avec les tables auteur, article et message. J'ai ajouté un système de connexion par identifiant et mot de passe pour réserver la publication aux auteurs, intégré des images et conçu la page équipe avec Tailwind CSS."
           link="https://jora-nathanael.alwaysdata.net/project/sae203/"
          images={["/Projet1.png", "/Projet11.png", "/Projet111.png"]}
        />
        <ProjectCard
          icon={<FaGlobe />}
          title="Construction de la présence en ligne de Tom Holland."
          text="construire la présence en ligne d'une personnalité, Tom Holland. Après une biographie et un benchmark d'autres acteurs, notre groupe a ciblé son audience à travers le parcours, un sport qui rappelle ses cascades dans Spider-Man. Nous avons imaginé la promotion d'un événement gratuit avec l'association Onde de choc, pour initier les jeunes. De mon côté, j'ai créé un site fictif d'inscription à l'événement, en HTML, CSS et PHP."
          link="https://canva.link/f482c4ys9yvu45f"
          images={["/Projet2.png", "/Projet22.png", "/Projet222.png"]}
        />
        <ProjectCard
          icon={<FaImage />}
          title="Agence immobilière à Sarcelles : maquettes Figma"
          text="en groupe, nous avons travaillé pour une agence immobilière fictive de Sarcelles. Nous avons analysé les sites de la concurrence, cartographié des parcours utilisateurs, puis réalisé les maquettes Figma du site, avec des composants réutilisables, des styles de couleurs et de textes, et un rendu responsive sur trois formats. De mon côté, j'ai testé le parcours d'un étudiant à la recherche d'un logement, repéré des problèmes comme l'absence de barre de recherche, proposé des solutions, puis conçu la page Vente et la page Contact."
          link="https://www.figma.com/proto/R8BTepWG94pH0LOhQJXaqx/Maquette-Agence-Immobili%C3%A8re-Amandine-Salmi-Nathanael-Jora-BOUMENGUE-Robin-BLACK%E2%80%93RIGHI?node-id=285-1026&t=XF50e1Tpg2V4zL1L-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=285%3A849&show-proto-sidebar=1"
          images={["/Projet3.png", "/Projet33.png", "/Projet333.png"]}
        />
        <ProjectCard
          icon={<FaCode />}
          title="Stratégie de communication internationale : Heymannbaude"
          text="nous avons élaboré une stratégie de communication sur 12 mois pour Heymannbaude, un lieu culturel et maison d'hôtes en Saxe, en Allemagne, qui cherchait à se faire connaître à l'international. Nous avons réalisé un audit, défini les cibles et les plateformes, puis présenté notre stratégie lors d'une soutenance devant un jury. De mon côté, j'ai proposé une mise à jour du site pour le rendre plus international, avec une version disponible en plusieurs langues. Ces propositions n'ont pas été développées, elles font partie de la stratégie. Cet exercice m'a aussi appris à présenter un projet à l'oral, et le jury a apprécié notre prise de parole."
          link="https://canva.link/hfzh2lso9c7gw6g"
          images={["/Projet4.png", "/Projet44.png", "/Projet444.png"]}
        />
      </section>

      <section id="apropos" className="px-6 md:px-16 py-12 md:py-20">
        <div className="grid lg:grid-cols-[1fr_1.3fr] gap-12 items-center">
          <div className="order-2 lg:order-1">
            <div className="bg-base-200 border-2 border-primary rounded-3xl p-4 md:p-6 shadow-lg shadow-primary/30">
              <h3 className="text-xl md:text-2xl font-bold">
                Mes <span className="text-primary">compétences</span>
              </h3>
              <div className="divider my-2"></div>

              <div className="space-y-3">
                <div className="bg-base-300 rounded-2xl p-4">
                  <h4 className="font-semibold">Langages</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="badge badge-primary badge-outline">HTML</span>
                    <span className="badge badge-primary badge-outline">CSS</span>
                    <span className="badge badge-primary badge-outline">JavaScript</span>
                  </div>
                </div>

                <div className="bg-base-300 rounded-2xl p-4">
                  <h4 className="font-semibold">Frontend</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="badge badge-primary badge-outline">Tailwind CSS</span>
                    <span className="badge badge-primary badge-outline">Radix UI</span>
                    <span className="badge badge-primary badge-outline">Chart.js</span>
                  </div>
                </div>

                <div className="bg-base-300 rounded-2xl p-4">
                  <h4 className="font-semibold">Design et multimédia</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="badge badge-primary badge-outline">Figma</span>
                    <span className="badge badge-primary badge-outline">Font Awesome</span>
                    <span className="badge badge-primary badge-outline">Google Fonts</span>
                    <span className="badge badge-primary badge-outline">DaVinci Resolve</span>
                  </div>
                </div>

                <div className="bg-base-300 rounded-2xl p-4">
                  <h4 className="font-semibold">Base de données</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="badge badge-primary badge-outline">MySQL</span>
                  </div>
                </div>

                <div className="bg-base-300 rounded-2xl p-4">
                  <h4 className="font-semibold">Hébergement et déploiement</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="badge badge-primary badge-outline">alwaysdata</span>
                    <span className="badge badge-primary badge-outline">FileZilla</span>
                  </div>
                </div>

                <div className="bg-base-300 rounded-2xl p-4">
                  <h4 className="font-semibold">Outils</h4>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className="badge badge-primary badge-outline">VS Code</span>
                    <span className="badge badge-primary badge-outline">GitHub</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 lg:order-2">
            <h2 className="text-4xl md:text-6xl font-bold">
              À propos <span className="text-primary">de moi</span>
            </h2>
            <p className="mt-6 text-lg md:text-xl font-semibold">
              Étudiant passionné par le numérique, la création et l'innovation.
            </p>
            <p className="mt-6 text-base md:text-lg opacity-80">
              Je suis BOUMENGUE Nathanaël Jora, étudiant en BUT MMI à l'IUT de Cergy-Pontoise. Passionné par le développement web, le design et les nouvelles technologies, je cherche à apprendre, à créer et à innover dans le monde du digital.
            </p>
          </div>
        </div>
      </section>

      <section id="contact" className="px-6 md:px-16 py-12 md:py-20">
        <div className="badge badge-outline mb-4">Contactez-moi</div>
        <h2 className="text-4xl md:text-6xl font-bold">Restons en contact !</h2>
        <p className="mt-6 text-base md:text-lg opacity-80">
          Pour toute collaboration ou opportunité, n'hésitez pas à me contacter.
          Je suis à la recherche d'un stage obligatoire de 10 semaines à partir du 5 avril.
        </p>
        <div className="mt-8 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <span className="p-4 rounded-2xl bg-base-200 text-primary text-xl shrink-0"><FaPhone /></span>
            <div>
              <p className="opacity-70">Téléphone</p>
              <p className="font-semibold">+688609600</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="p-4 rounded-2xl bg-base-200 text-primary text-xl shrink-0"><FaEnvelope /></span>
            <div className="min-w-0">
              <p className="opacity-70">Email</p>
              <p className="font-semibold break-all">Boumenguejora@gmail.com</p>
            </div>
          </div>
        </div>
        <div className="flex gap-3 mt-8">
          <a href="https://www.linkedin.com/in/nathanael-jora-boumengue/" target="_blank" rel="noreferrer" className="btn btn-circle btn-outline"><FaLinkedinIn /></a>
          <a href="https://github.com/boumenguejora-cell" target="_blank" rel="noreferrer" className="btn btn-circle btn-outline"><FaGithub /></a>
        </div>
      </section>
    </div>
  );
}
