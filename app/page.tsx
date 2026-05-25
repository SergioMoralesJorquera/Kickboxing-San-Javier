import GalleryCarousel from "./components/GalleryCarousel";
import TestimonialSlider from "./components/TestimonialSlider";
import { client } from "../sanity/lib/client";
import { urlFor } from "../sanity/lib/image";
import {
  classesQuery,
  coachesQuery,
  galleryQuery,
  homePageQuery,
  plansQuery,
  settingsQuery,
  testimonialsQuery,
} from "../sanity/lib/queries";

export const revalidate = 60;

type SanityImage = Parameters<typeof urlFor>[0];

type HomePageData = {
  eyebrow?: string;
  title?: string;
  highlight?: string;
  subtitle?: string;
  primaryButton?: string;
  secondaryButton?: string;
  heroImage?: SanityImage;
};

type ClassData = {
  title?: string;
  level?: string;
  schedule?: string;
  hour?: string;
  image?: SanityImage;
};

type PlanData = {
  name?: string;
  price?: string;
  period?: string;
  featured?: boolean;
  features?: string[];
};

type CoachData = {
  name?: string;
  role?: string;
  bio?: string;
  image?: SanityImage;
};

type GalleryData = {
  title?: string;
  image?: SanityImage;
};

type TestimonialData = {
  name?: string;
  text?: string;
  stars?: number;
};

type SettingsData = {
  phone?: string;
  whatsapp?: string;
  email?: string;
  address?: string;
  hours?: string;
  mapQuery?: string;
};

async function fetchSanity<T>(query: string, fallback: T): Promise<T> {
  try {
    const result = await client.fetch<T>(query);
    return result ?? fallback;
  } catch {
    return fallback;
  }
}

function sanityImageUrl(image?: SanityImage) {
  if (!image) return undefined;

  try {
    return urlFor(image).width(1400).quality(85).url();
  } catch {
    return undefined;
  }
}

function cleanText(value: string | undefined, fallback: string) {
  return value?.trim() || fallback;
}

function cleanList(value: string[] | undefined, fallback: string[]) {
  const items = value?.filter((item) => item.trim().length > 0);
  return items && items.length > 0 ? items : fallback;
}

const classes = [
  { title: "Kickboxing", level: "Nivel Inicial", schedule: "Lun - Mie - Vie", hour: "19:00 hrs", icon: "K" },
  { title: "Kickboxing", level: "Nivel Intermedio", schedule: "Lun - Mie - Vie", hour: "20:00 hrs", icon: "K" },
  { title: "Kickboxing", level: "Avanzado", schedule: "Mar - Jue", hour: "20:00 hrs", icon: "A" },
  { title: "Acondicionamiento", level: "Funcional", schedule: "Mar - Jue - Sab", hour: "09:00 hrs", icon: "F" },
];

const plans = [
  {
    name: "Plan mensual",
    price: "$35.000",
    period: "/mes",
    featured: false,
    features: ["Acceso ilimitado a clases", "Todos los horarios", "Seguimiento personalizado", "Comunidad Kickboxing San Javier"],
  },
  {
    name: "Plan trimestral",
    price: "$90.000",
    period: "/3 meses",
    featured: true,
    features: ["Acceso ilimitado a clases", "Todos los horarios", "Seguimiento personalizado", "Comunidad Kickboxing San Javier"],
  },
  {
    name: "Plan semestral",
    price: "$165.000",
    period: "/6 meses",
    featured: false,
    features: ["Acceso ilimitado a clases", "Todos los horarios", "Seguimiento personalizado", "Comunidad Kickboxing San Javier"],
  },
];

const coaches = [
  { name: "Lucas Romero", role: "Head Coach" },
  { name: "Melina Valdez", role: "Kickboxing Coach" },
  { name: "Ignacio Segovia", role: "Muay Thai & Kickboxing" },
  { name: "Sofia Diaz", role: "Functional Coach" },
];

const benefits = [
  { label: "Entrenamiento funcional", icon: "/icon-glove.svg" },
  { label: "Mejora tu condicion", icon: "/icon-heart.svg" },
  { label: "Defensa personal", icon: "/icon-shield.svg" },
  { label: "Disciplina mental", icon: "/icon-brain.svg" },
] as const;

function BrandLogo({ size = "md" }: { size?: "sm" | "md" | "lg" }) {
  const sizes = {
    sm: "h-12 w-12",
    md: "h-16 w-16",
    lg: "h-24 w-24",
  };

  return (
    <img
      src="/logo-kickboxing-san-javier.png"
      alt="Logo Kickboxing San Javier"
      className={`${sizes[size]} shrink-0 rounded-full object-cover`}
    />
  );
}

function SectionTitle({ children, showLogo = true }: { children: React.ReactNode; showLogo?: boolean }) {
  return (
    <div className="flex items-start gap-4">
      {showLogo && <BrandLogo size="sm" />}
      <div>
        <h2 className="text-2xl font-black uppercase italic text-white sm:text-3xl">{children}</h2>
        <div className="mt-2 flex gap-1">
          <span className="h-2 w-12 skew-x-[-20deg] bg-yellow-400" />
          <span className="h-2 w-3 skew-x-[-20deg] bg-yellow-400" />
          <span className="h-2 w-3 skew-x-[-20deg] bg-yellow-400" />
        </div>
      </div>
    </div>
  );
}

export default async function Home() {
  const [homePage, cmsClasses, cmsPlans, cmsCoaches, cmsGallery, cmsTestimonials, settings] = await Promise.all([
    fetchSanity<HomePageData | null>(homePageQuery, null),
    fetchSanity<ClassData[]>(classesQuery, []),
    fetchSanity<PlanData[]>(plansQuery, []),
    fetchSanity<CoachData[]>(coachesQuery, []),
    fetchSanity<GalleryData[]>(galleryQuery, []),
    fetchSanity<TestimonialData[]>(testimonialsQuery, []),
    fetchSanity<SettingsData | null>(settingsQuery, null),
  ]);

  const heroImage = sanityImageUrl(homePage?.heroImage) || "/hero-fighters.png";
  const displayClasses =
    cmsClasses.length > 0
      ? cmsClasses.map((item, index) => {
          const fallback = classes[index % classes.length];
          return {
            title: cleanText(item.title, fallback.title),
            level: cleanText(item.level, fallback.level),
            schedule: cleanText(item.schedule, fallback.schedule),
            hour: cleanText(item.hour, fallback.hour),
            icon: fallback.icon,
            imageUrl: sanityImageUrl(item.image),
          };
        })
      : classes.map((item) => ({ ...item, imageUrl: undefined as string | undefined }));
  const displayPlans =
    cmsPlans.length > 0
      ? cmsPlans.map((plan, index) => {
          const fallback = plans[index % plans.length];
          return {
            name: cleanText(plan.name, fallback.name),
            price: cleanText(plan.price, fallback.price),
            period: cleanText(plan.period, fallback.period),
            featured: plan.featured ?? fallback.featured,
            features: cleanList(plan.features, fallback.features),
          };
        })
      : plans;
  const displayCoaches =
    cmsCoaches.length > 0
      ? cmsCoaches.map((coach, index) => {
          const fallback = coaches[index % coaches.length];
          return {
            name: cleanText(coach.name, fallback.name),
            role: cleanText(coach.role, fallback.role),
            bio: coach.bio,
            imageUrl: sanityImageUrl(coach.image),
          };
        })
      : coaches.map((coach) => ({ ...coach, bio: undefined as string | undefined, imageUrl: undefined as string | undefined }));
  const displayGallery =
    cmsGallery.length > 0
      ? cmsGallery.map((image, index) => ({
          title: cleanText(image.title, `Galeria ${index + 1}`),
          imageUrl: sanityImageUrl(image.image),
        }))
      : undefined;
  const displayTestimonials =
    cmsTestimonials.length > 0
      ? cmsTestimonials.map((testimonial) => ({
          name: cleanText(testimonial.name, "Alumno"),
          text: cleanText(testimonial.text, "Excelente experiencia de entrenamiento."),
          stars: Math.min(5, Math.max(1, testimonial.stars ?? 5)),
        }))
      : undefined;
  const whatsappNumber = (settings?.whatsapp || "+56996863774").replace(/\D/g, "");
  const mapQuery = encodeURIComponent(settings?.mapQuery || settings?.address || "San Javier, Region del Maule, Chile");

  return (
    <main className="min-h-screen bg-black text-zinc-100">
      <div className="site-shell mx-auto w-full max-w-[1180px] border-x border-yellow-500/25">
        <header className="sticky top-0 z-50 flex min-h-20 flex-wrap items-center justify-between gap-3 border-b border-yellow-500/30 bg-black/90 px-4 py-3 shadow-[0_18px_55px_rgba(0,0,0,0.44)] backdrop-blur md:px-6 lg:flex-nowrap">
          <a href="#inicio" className="flex min-w-0 items-center gap-3 sm:gap-4">
            <BrandLogo size="md" />
            <div className="hidden leading-[0.72] sm:block">
              <p className="text-base font-black uppercase text-white sm:text-xl">Kickboxing</p>
              <p className="text-base font-black uppercase text-yellow-400 sm:text-xl">San Javier</p>
            </div>
          </a>

          <nav className="hidden items-center gap-7 text-sm font-black uppercase lg:flex">
            {["Inicio", "Clases", "Planes", "Entrenadores", "Galeria", "Testimonios", "Contacto"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="border-b-2 border-transparent py-2 transition hover:border-yellow-400 hover:text-yellow-400">
                {item}
              </a>
            ))}
          </nav>

          <a href={`https://wa.me/${whatsappNumber}`} className="inline-flex items-center gap-2 bg-yellow-400 px-5 py-3 text-xs font-black uppercase text-black shadow-[0_0_24px_rgba(255,195,0,0.24)] transition hover:-translate-y-0.5 hover:bg-yellow-300">
            <span className="text-sm">WA</span>
            <span>WhatsApp</span>
          </a>

          <nav className="order-3 flex w-full gap-4 overflow-x-auto border-t border-yellow-500/20 pt-3 text-[11px] font-black uppercase lg:hidden">
            {["Inicio", "Clases", "Planes", "Entrenadores", "Galeria", "Testimonios", "Contacto"].map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="shrink-0 border-b-2 border-transparent pb-2 transition hover:border-yellow-400 hover:text-yellow-400">
                {item}
              </a>
            ))}
          </nav>
        </header>

        <section id="inicio" className="relative min-h-[620px] overflow-hidden border-b border-yellow-500/30 px-4 py-14 sm:px-6 md:min-h-[670px] md:px-11 md:py-20">
          <div className="absolute inset-0 bg-cover bg-[68%_center] opacity-95 md:bg-[62%_center]" style={{ backgroundImage: `url(${heroImage})` }} />
          <div className="absolute inset-0 bg-gradient-to-r from-black via-black/86 to-black/30 md:via-black/78 md:to-black/5" />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20" />
          <div className="hero-scanline absolute inset-0 opacity-20" />
          <div className="absolute right-4 top-16 h-[420px] w-12 skew-x-[-18deg] bg-yellow-400/10 md:right-10 md:h-[520px] md:w-16" />
          <div className="absolute right-24 top-0 h-[330px] w-1 skew-x-[-18deg] bg-yellow-400/55 md:right-32 md:h-[430px]" />

          <div className="relative z-10 max-w-2xl">
            <p className="font-fight mb-5 text-xs font-medium uppercase tracking-[0.24em] text-yellow-400 sm:mb-7 sm:text-sm sm:tracking-[0.32em]">{cleanText(homePage?.eyebrow, "Disciplina. Fuerza. Confianza.")}</p>
            <h1 className="font-fight max-w-[600px] text-[clamp(3rem,15vw,4.5rem)] font-bold uppercase italic leading-[0.9] text-white md:text-7xl">
              {cleanText(homePage?.title, "Entrena")} <span className="block text-yellow-400">{cleanText(homePage?.highlight, "Kickboxing")}</span> en San Javier
            </h1>
            <p className="mt-5 max-w-md text-base text-zinc-200 sm:text-xl">{cleanText(homePage?.subtitle, "Mas que un entrenamiento. Una transformacion.")}</p>

            <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap sm:gap-4">
              <a href="#contacto" className="font-fight bg-yellow-400 px-6 py-4 text-center text-sm font-semibold uppercase text-black shadow-[0_0_30px_rgba(255,195,0,0.24)] transition hover:-translate-y-0.5 hover:bg-yellow-300 sm:px-8">
                {cleanText(homePage?.primaryButton, "Clase de prueba")} -&gt;
              </a>
              <a href="#clases" className="font-fight border border-yellow-400/70 bg-black/40 px-6 py-4 text-center text-sm font-semibold uppercase text-white transition hover:-translate-y-0.5 hover:bg-yellow-400 hover:text-black sm:px-8">
                {cleanText(homePage?.secondaryButton, "Ver horarios")}
              </a>
            </div>

            <div className="mt-10 grid max-w-4xl grid-cols-1 gap-4 min-[430px]:grid-cols-2 md:mt-14 md:grid-cols-4 md:gap-x-8 md:gap-y-5">
              {benefits.map((item) => (
                <div key={item.label} className="font-fight flex min-h-14 items-center gap-3 text-xs font-medium uppercase leading-tight text-zinc-100">
                  <img src={item.icon} alt="" className="h-12 w-12 shrink-0 object-contain" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="clases" className="border-b border-yellow-500/30 px-4 py-5 sm:px-6 md:px-14 md:py-8">
          <div className="section-frame grid gap-5 p-4 lg:grid-cols-[270px_1fr] lg:p-5">
            <div>
              <SectionTitle showLogo={false}>Clases y horarios</SectionTitle>
              <p className="mt-6 text-sm leading-6 text-zinc-300">Clases para todos los niveles. Elige el horario que mejor se adapte a tu rutina.</p>
              <a href="#contacto" className="mt-8 inline-block border border-yellow-400 px-5 py-3 text-xs font-black uppercase text-white transition hover:-translate-y-0.5 hover:bg-yellow-400 hover:text-black">
                Ver todos los horarios
              </a>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {displayClasses.map((item, index) => (
                <article
                  key={`${item.title}-${item.level}`}
                  className="premium-card group relative overflow-hidden border border-zinc-700 transition duration-300 hover:-translate-y-2 hover:border-yellow-400"
                >
                  <div className="relative h-36 overflow-hidden bg-zinc-900">
                    <div
                      className="absolute inset-0 bg-[url('/fightlab-reference.png')] bg-cover bg-[length:1080px_auto] opacity-80 transition duration-500 group-hover:scale-110 group-hover:opacity-100"
                      style={{
                        backgroundImage: item.imageUrl ? `url(${item.imageUrl})` : undefined,
                        backgroundPosition: item.imageUrl ? "center" : `${34 + index * 12}% 34%`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                    <div className="absolute bottom-[-22px] left-1/2 grid h-14 w-14 -translate-x-1/2 place-items-center rounded-full border border-yellow-400 bg-black text-lg font-black text-yellow-400 transition group-hover:scale-110 group-hover:bg-yellow-400 group-hover:text-black">
                      {item.icon}
                    </div>
                  </div>
                  <div className="px-4 pb-5 pt-8 text-center">
                    <h3 className="text-sm font-black uppercase text-white">{item.title}</h3>
                    <p className="text-sm font-black uppercase text-yellow-400">{item.level}</p>
                    <div className="mx-auto my-4 h-px w-16 bg-zinc-700" />
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-300">{item.schedule}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-wider text-zinc-300">{item.hour}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="planes" className="border-b border-yellow-500/30 px-4 py-3 sm:px-6">
          <div className="section-frame grid gap-8 p-4 sm:p-5 md:p-7 lg:grid-cols-[1fr_300px]">
            <div>
            <SectionTitle showLogo={false}>Planes</SectionTitle>
            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {displayPlans.map((plan) => (
                <article key={plan.name} className={`premium-card relative border p-7 transition hover:-translate-y-1 ${plan.featured ? "border-yellow-400 bg-zinc-950" : "border-yellow-500/40 bg-black"}`}>
                  {plan.featured && <div className="absolute left-0 top-0 w-full bg-yellow-400 py-2 text-center text-xs font-black uppercase text-black">Mas elegido</div>}
                  <p className={`text-sm font-bold uppercase text-zinc-200 ${plan.featured ? "mt-7" : ""}`}>{plan.name}</p>
                  <p className="mt-4 text-3xl font-black text-white sm:text-4xl">{plan.price}<span className="text-sm text-yellow-400"> {plan.period}</span></p>
                  <ul className="mt-6 space-y-3 text-sm text-zinc-300">
                    {plan.features.map((feature) => (
                      <li key={feature}>- {feature}</li>
                    ))}
                  </ul>
                  <button className="mt-8 w-full border border-yellow-400 py-3 text-xs font-black uppercase text-white transition hover:-translate-y-0.5 hover:bg-yellow-400 hover:text-black">
                    Elegir plan
                  </button>
                </article>
              ))}
            </div>
            </div>
          <aside className="flex min-h-72 flex-col justify-end border border-yellow-500/50 bg-[url('/fightlab-reference.png')] bg-[length:1080px_auto] bg-[80%_50%] p-5 shadow-[inset_0_0_80px_rgba(0,0,0,0.7)] sm:p-7 lg:min-h-80">
            <h3 className="mt-4 text-3xl font-black uppercase italic text-yellow-400">Tu mejor version <span className="block text-white">empieza aca</span></h3>
            <p className="mt-4 text-sm text-zinc-200">Consulta por promociones para estudiantes y grupos.</p>
            <a href="#contacto" className="mt-8 border border-yellow-400 bg-black/60 px-5 py-3 text-center text-xs font-black uppercase transition hover:-translate-y-0.5 hover:bg-yellow-400 hover:text-black">
              Consultar ahora
            </a>
          </aside>
          </div>
        </section>

        <section id="entrenadores" className="border-b border-yellow-500/30 px-4 py-5 sm:px-6 md:px-14 md:py-8">
          <div className="section-frame grid gap-5 p-4 lg:grid-cols-[270px_1fr] lg:p-5">
            <div>
              <SectionTitle showLogo={false}>Entrenadores</SectionTitle>
              <p className="mt-6 text-sm leading-6 text-zinc-300">Profesionales apasionados por el kickboxing y comprometidos con tu progreso dentro y fuera del gimnasio.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {displayCoaches.map((coach, index) => (
                <article key={coach.name} className="premium-card border border-zinc-700 p-4 transition hover:-translate-y-1 hover:border-yellow-400">
                  <div
                    className="h-40 bg-[url('/fightlab-reference.png')] bg-cover bg-[length:1080px_auto] grayscale"
                    style={{
                      backgroundImage: coach.imageUrl ? `url(${coach.imageUrl})` : undefined,
                      backgroundPosition: coach.imageUrl ? "center" : `${38 + index * 13}% 67%`,
                    }}
                  />
                  <h3 className="mt-5 text-sm font-black uppercase italic text-yellow-400">{coach.name}</h3>
                  <p className="mt-1 text-xs text-zinc-300">{coach.role}</p>
                  {coach.bio && <p className="mt-3 text-xs leading-5 text-zinc-400">{coach.bio}</p>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="galeria" className="border-b border-yellow-500/30 px-4 py-3 sm:px-6">
          <div className="section-frame p-4 sm:p-5 md:p-7">
            <SectionTitle showLogo={false}>Galeria</SectionTitle>
            <GalleryCarousel images={displayGallery} />
          </div>
        </section>

        <section id="testimonios" className="border-b border-yellow-500/30 px-4 py-3 sm:px-6">
          <div className="section-frame grid gap-8 p-4 sm:p-5 md:grid-cols-[240px_1fr] md:p-7">
            <div>
              <SectionTitle showLogo={false}>Testimonios</SectionTitle>
              <p className="mt-5 text-sm uppercase tracking-[0.18em] text-zinc-300">Quienes nos respalda.</p>
            </div>
            <TestimonialSlider items={displayTestimonials} />
          </div>
        </section>

        <section id="contacto" className="px-4 py-3 sm:px-6">
          <div className="section-frame grid gap-8 p-4 sm:p-5 md:p-7 lg:grid-cols-[300px_1fr_1fr]">
            <div>
            <h2 className="text-3xl font-black uppercase italic text-white sm:text-4xl">Contacto <span className="block text-yellow-400">Escribinos</span></h2>
            <p className="mt-4 text-sm text-zinc-300">Consultas, clases de prueba o mas informacion. Respondemos rapido por WhatsApp.</p>
            <a href={`https://wa.me/${whatsappNumber}`} className="mt-8 inline-flex bg-yellow-400 px-8 py-4 text-sm font-black uppercase text-black shadow-[0_0_24px_rgba(255,195,0,0.2)] transition hover:-translate-y-0.5 hover:bg-yellow-300">
              WhatsApp
            </a>
            </div>
          <div className="space-y-5 border-t border-yellow-500/30 pt-6 text-sm text-zinc-300 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p><span className="font-black uppercase text-yellow-400">Direccion</span><br />{cleanText(settings?.address, "San Javier, Region del Maule")}</p>
            <p><span className="font-black uppercase text-yellow-400">Telefono</span><br />{cleanText(settings?.phone, "+56 9 9686 3774")}</p>
            <p><span className="font-black uppercase text-yellow-400">Email</span><br />{cleanText(settings?.email, "contacto@kickboxingsanjavier.cl")}</p>
            <p><span className="font-black uppercase text-yellow-400">Horarios de atencion</span><br />{cleanText(settings?.hours, "Lun a Vie: 17:00 a 21:30 hrs")}</p>
          </div>
          <div className="min-h-64 overflow-hidden border border-yellow-500/35 bg-zinc-950 shadow-[inset_0_0_60px_rgba(255,195,0,0.04)]">
            <iframe
              title="Mapa de San Javier, Region del Maule, Chile"
              src={`https://www.google.com/maps?q=${mapQuery}&output=embed`}
              className="h-64 w-full grayscale contrast-125"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          </div>
        </section>
      </div>
    </main>
  );
}
