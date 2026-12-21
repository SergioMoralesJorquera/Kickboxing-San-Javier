import Image from "next/image";
import type { CSSProperties } from "react";
import ClubFilm from "./components/ClubFilm";
import GalleryCarousel from "./components/GalleryCarousel";
import TestimonialSlider from "./components/TestimonialSlider";
import SiteHeader from "./components/SiteHeader";
import Hero from "./components/Hero";
import CardSpotlight from "./components/CardSpotlight";
import SiteMetrics from "./components/SiteMetrics";
import Icon from "./components/Icon";
import TrainingOptions, { type FirstClassVisit } from "./components/TrainingOptions";
import FirstClassQuestions, { type FirstClassQuestion } from "./components/FirstClassQuestions";
import { localPhotos } from "./lib/local-photos";
import { clubLogo, publicAsset } from "./lib/public-asset";
import { clubAddress, clubPlans, individualClassPrice, weeklyClasses, type ClassItem, type TrainingPlan } from "./lib/training";
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";
import { classesQuery, coachesQuery, galleryQuery, homePageQuery, plansQuery, settingsQuery, testimonialsQuery } from "../sanity/lib/queries";

type SanityImage = Parameters<typeof urlFor>[0];
type HomePageData = {
  subtitle?: string;
  firstClassVisit?: FirstClassVisit | null;
  firstClassFaqs?: FirstClassQuestion[];
  trainingVideoUrl?: string | null;
  trainingCaptionsUrl?: string | null;
};
type CoachData = { name?: string; role?: string; bio?: string; image?: SanityImage };
type GalleryData = { title?: string; image?: SanityImage };
type TestimonialData = { name?: string; text?: string; stars?: number; image?: SanityImage };
type SettingsData = { phone?: string; whatsapp?: string; email?: string; address?: string; hours?: string; mapQuery?: string };

async function fetchSanity<T>(query: string, fallback: T): Promise<T> {
  // Pages reads Sanity once per build. The Next.js server can refresh it between builds.
  const revalidate = process.env.GITHUB_PAGES === "true" ? false : 60;
  try { return (await client.fetch<T>(query, {}, { next: { revalidate } })) ?? fallback; }
  catch { return fallback; }
}
function imageUrl(image?: SanityImage, size?: number) {
  if (!image) return undefined;
  try {
    const builder = urlFor(image).quality(85).auto("format");
    return size ? builder.width(size).height(size).fit("crop").url() : builder.width(1600).url();
  }
  catch { return undefined; }
}
function text(value: string | undefined, fallback: string) { return value?.trim() || fallback; }

const benefits = [
  { label: "Técnica y movimiento", icon: publicAsset("/icon-glove.svg") },
  { label: "Condición física", icon: publicAsset("/icon-heart.svg") },
  { label: "Defensa personal", icon: publicAsset("/icon-shield.svg") },
  { label: "Disciplina mental", icon: publicAsset("/icon-brain.svg") },
];

function InstagramLink({ showHandle = false }: { showHandle?: boolean }) {
  const handle = "kickboxing_sanjavier";
  return (
    <a
      className="instagram-link"
      href={`https://www.instagram.com/${handle}/`}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Instagram de @${handle} (se abre en otra pestaña)`}
    >
      <Icon name="instagram" />
      <span>{showHandle ? `@${handle}` : "Instagram"}</span>
    </a>
  );
}

function HeroTitle() {
  const title = "Kickboxing";
  const location = "en San Javier";

  return (
    <h1 id="hero-title" aria-label={`${title} ${location}`}>
      <strong aria-hidden="true">
        {Array.from(title, (letter, index) => (
          <span key={index} style={{ "--letter": index } as CSSProperties}>{letter}</span>
        ))}
      </strong>{" "}
      <span aria-hidden="true">{location}</span>
    </h1>
  );
}

export default async function Home() {
  const [home, cmsClasses, cmsPlans, coaches, gallery, testimonials, settings] = await Promise.all([
    fetchSanity<HomePageData | null>(homePageQuery, null), fetchSanity<ClassItem[]>(classesQuery, []),
    fetchSanity<TrainingPlan[]>(plansQuery, []), fetchSanity<CoachData[]>(coachesQuery, []),
    fetchSanity<GalleryData[]>(galleryQuery, []), fetchSanity<TestimonialData[]>(testimonialsQuery, []),
    fetchSanity<SettingsData | null>(settingsQuery, null),
  ]);
  const displayClasses = cmsClasses.filter((item) => item.title?.trim());
  const displayPlans = cmsPlans.filter((item) => item.name?.trim());
  const displayCoaches = coaches
    .filter((coach) => coach.name?.trim())
    .map((coach) => ({ ...coach, photoUrl: imageUrl(coach.image, 200) }));
  const displayTestimonials = testimonials
    .filter((item) => item.name?.trim() && item.text?.trim())
    .map((item) => ({ name: item.name!, text: item.text!, stars: item.stars, photoUrl: imageUrl(item.image, 128) }));
  const [trainer, ...staff] = displayCoaches;
  const phone = text(settings?.phone, "+56 9 9686 3774");
  const cmsPhotos = gallery.map((item) => ({ title: text(item.title, "Kickboxing San Javier"), imageUrl: imageUrl(item.image) })).filter((item) => item.imageUrl);
  const displayPhotos = [...localPhotos, ...cmsPhotos];
  const whatsappNumber = (settings?.whatsapp || "+56996863774").replace(/\D/g, "");
  const whatsapp = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
  const contactUrl = whatsapp("Hola, tengo una pregunta sobre las clases de Kickboxing San Javier.");
  const trialUrl = whatsapp("Hola, quiero coordinar mi primera clase de kickboxing. ¿Hay cupos esta semana?");
  const classes = displayClasses.length ? displayClasses : weeklyClasses;
  const plans = displayPlans.length ? displayPlans : clubPlans;
  const classPrice = individualClassPrice(plans);
  const address = text(settings?.address, clubAddress);
  const mapLocation = settings?.mapQuery?.trim() || (address === clubAddress ? `${address}, Maule, Chile` : address);
  const mapQuery = encodeURIComponent(mapLocation);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${mapQuery}`;

  return <div className="kb-site">
    <CardSpotlight />
    <SiteMetrics />
    <a className="skip-link" href="#contenido">Saltar al contenido</a>
    <SiteHeader whatsappUrl={trialUrl} hasTestimonials={displayTestimonials.length > 0} />
    <main id="contenido">
      <Hero>
        <Image
          className="hero-image"
          src={publicAsset("/hero-fighters.png")}
          alt="Ilustración de dos deportistas de kickboxing con los colores del club"
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority="high"
        />
        <div className="container hero-layout">
          <div className="hero-copy">
            <p className="hero-location"><Icon name="pin" /> Región del Maule</p>
            <HeroTitle />
            <p className="hero-motto">
              <strong><span>Supera tus límites.</span>{" "}Tu mejor versión comienza aquí.</strong>
            </p>
            <div className="hero-description">
              {home?.subtitle?.trim() && <p>{home.subtitle.trim()}</p>}
              <ul className="hero-focus" role="list">
                <li>Disciplina</li>
                <li>Condición física</li>
              </ul>
            </div>
            <div className="hero-buttons">
              <a id="hero-primary-action" href={trialUrl} className="button button-yellow" target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" /> Quiero mi primera clase
              </a>
              <a href="#clases" className="hero-secondary-action">Ver horarios y planes<Icon name="arrow" /></a>
            </div>
            <ul className="hero-facts" role="list">
              <li><Icon name="check" />Aceptamos principiantes</li>
              {classPrice && <li><Icon name="check" />Desde {classPrice} por clase</li>}
            </ul>
          </div>
        </div>
      </Hero>
      <TrainingOptions
        visit={home?.firstClassVisit}
        address={address}
        classes={classes}
        plans={plans}
        showClubRates={!displayPlans.length}
        whatsappNumber={whatsappNumber}
      />
      <section id="entrenadores" className="section school-section" aria-labelledby="school-title">
        <div className="container">
          <div className="school-layout">
            <div className="school-story">
              <p className="section-kicker">La escuela</p>
              <h2 className="content-title" id="school-title">Tu <span>entrenador</span></h2>
              <div className="trainer-name">
                {trainer?.photoUrl && <Image src={trainer.photoUrl} alt="" width={62} height={62} unoptimized />}
                <div>
                  <h3>{trainer?.name || "Javier Alberto Morales Bravo"}</h3>
                  {trainer?.role && <span>{trainer.role}</span>}
                </div>
              </div>
              <p>{trainer?.bio || "En la escuela recibimos a quienes empiezan desde cero. Trabajamos la técnica, el movimiento y la condición física con práctica guiada y ejercicios en equipo."}</p>
              <a className="text-link school-gallery-link" href="#galeria">Ver fotos del club<Icon name="arrow" /></a>
            </div>
            <ClubFilm videoUrl={home?.trainingVideoUrl} captionsUrl={home?.trainingCaptionsUrl} />
          </div>
          {staff.length > 0 && (
            <div className="school-coaches">
              <h3>Equipo de entrenadores</h3>
              <div className="coaches-grid">
                {staff.map((coach, index) => (
                  <article className="coach-card spotlight-card" key={`${coach.name}-${index}`}>
                    {coach.photoUrl && (
                      <div className="coach-photo">
                        <Image src={coach.photoUrl} alt="" fill sizes="(max-width: 760px) 64px, 80px" unoptimized />
                      </div>
                    )}
                    <div>
                      <h4>{coach.name}</h4>
                      {coach.role && <span>{coach.role}</span>}
                      {coach.bio && <p>{coach.bio}</p>}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
          <ul className="benefits-grid" role="list">
            {benefits.map((benefit) => <li key={benefit.label}><Image src={benefit.icon} width={30} height={30} alt="" /><span>{benefit.label}</span></li>)}
          </ul>
        </div>
      </section>
      {displayTestimonials.length > 0 && (
        <section id="testimonios" className="section testimonials-section" aria-labelledby="testimonial-title">
          <div className="container testimonials-layout">
            <h2 id="testimonial-title" className="content-title">Nuestros <span>alumnos</span></h2>
            <TestimonialSlider items={displayTestimonials} />
          </div>
        </section>
      )}
      <section id="galeria" className="section gallery-section" aria-labelledby="gallery-title">
        <div className="container">
          <div className="gallery-heading">
            <div className="content-heading">
              <h2 className="content-title" id="gallery-title">Galería <span>del club</span></h2>
              <span className="heading-rule" aria-hidden="true" />
            </div>
            <InstagramLink showHandle />
          </div>
          <GalleryCarousel images={displayPhotos} />
        </div>
      </section>
      <FirstClassQuestions
        visit={home?.firstClassVisit}
        items={home?.firstClassFaqs}
        whatsappUrl={contactUrl}
        classes={classes}
        plans={plans}
        clubRates={!displayPlans.length}
        address={address}
      />
      <section id="contacto" className="section contact-section" aria-labelledby="contact-title" data-hide-enrollment="">
        <div className="container">
          <div className="content-heading">
            <h2 className="content-title" id="contact-title">Contacto</h2>
            <span className="heading-rule" aria-hidden="true" />
          </div>
          <div className="contact-grid">
            <div className="contact-card contact-primary spotlight-card">
              <h3>Coordina tu primera clase</h3>
              <p>Escríbenos con el día y la hora que prefieres para confirmar tu cupo.</p>
              <div className="contact-actions">
                <a id="contact-primary-action" data-trial-action className="button button-black" href={trialUrl} target="_blank" rel="noopener noreferrer">
                  <Icon name="whatsapp" /> Escribir por WhatsApp
                </a>
                <a className="contact-number" href={`tel:${phone.replace(/[^+\d]/g, "")}`} aria-label={`Llamar al ${phone}`}>
                  {phone}
                </a>
              </div>
            </div>
            <div className="contact-card contact-location spotlight-card">
              <div className="contact-address">
                <div className="contact-location-icon"><Icon name="pin" /></div>
                <div>
                  <h3>Dónde entrenamos</h3>
                  <p>{address}</p>
                </div>
              </div>
              {settings?.hours && <p className="contact-hours"><Icon name="clock" /> {settings.hours}</p>}
              <a
                className="button button-outline contact-directions"
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Cómo llegar<Icon name="arrow" />
              </a>
              {settings?.email && <a className="contact-email" href={`mailto:${settings.email}`}>{settings.email}</a>}
            </div>
          </div>
          <div className="map-card">
            <div className="map-heading">
              <h3>Ubicación<span> del club</span></h3>
              <a className="map-link" href={mapsUrl} target="_blank" rel="noopener noreferrer" aria-label="Abrir en Google Maps">
                <span><span className="map-link-prefix">Abrir en </span>Google Maps</span>
                <Icon name="arrow" />
              </a>
            </div>
            <iframe
              className="map-panel"
              title={`Mapa de Kickboxing San Javier en ${address}`}
              src={`https://www.google.com/maps?q=${mapQuery}&z=17&output=embed`}
              width="100%"
              height={280}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </main>
    <footer className="site-footer" data-hide-enrollment="">
      <div className="container footer-inner">
        <div className="footer-club">
          <a className="brand" href="#inicio" aria-label="Kickboxing San Javier, inicio">
            <Image src={clubLogo} alt="" width={44} height={44} />
            <span>KICKBOXING<strong>SAN JAVIER</strong></span>
          </a>
          <p>Disciplina dentro y fuera del ring.</p>
        </div>
        <nav className="footer-nav" aria-label="Enlaces del pie de página">
          <a href="#primera-clase">Primera clase</a>
          <a href="#clases">Horarios</a>
          <a href="#planes">Planes</a>
          <InstagramLink />
        </nav>
        <a className="back-top" href="#inicio" aria-label="Volver arriba">
          <span>Volver arriba</span><Icon name="arrow" />
        </a>
      </div>
    </footer>
  </div>;
}
