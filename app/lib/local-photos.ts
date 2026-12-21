import { publicAsset } from "./public-asset";

export type LocalPhoto = {
  title: string;
  caption: string;
  imageUrl: string;
  position?: string;
};

function clubPhoto(index: number, caption: string, title: string, position = "50% 50%"): LocalPhoto {
  const suffix = index ? ` (${index})` : "";
  return {
    imageUrl: publicAsset(`/photos/WhatsApp Image 2026-12-13 at 4.59.43 PM${suffix}.jpeg`),
    title, caption, position,
  };
}

export const firstVisitPhoto = clubPhoto(6, "Práctica guiada",
  "Un alumno practica golpes con su entrenador en una sesión de manoplas", "57% 40%");
export const cornerPhoto = clubPhoto(3, "Entre asaltos",
  "El entrenador da indicaciones al boxeador sentado en la esquina del ring", "43% 43%");

// The first four form the gallery cover. Keep only one copy of each shot.
export const localPhotos: LocalPhoto[] = [
  {
    title: "Un deportista practica un golpe recto con las manoplas del entrenador",
    caption: "Trabajo de manoplas",
    imageUrl: publicAsset("/photos/trabajo-de-manoplas.webp"),
    position: "48% 42%",
  },
  clubPhoto(7, "En guardia", "Retrato en blanco y negro de un boxeador con casco y guantes", "50% 38%"),
  clubPhoto(0, "Junto al equipo", "Un deportista levanta los brazos al salir del ring junto a su equipo"),
  {
    title: "Patada alta durante un encuentro de kickboxing",
    caption: "Kickboxing en el ring",
    imageUrl: publicAsset("/photos/patada-en-competencia.webp"),
    position: "50% 48%",
  },
  firstVisitPhoto,
  clubPhoto(1, "La esquina azul", "El entrenador conversa con un boxeador junto a las cuerdas azules"),
  cornerPhoto,
  clubPhoto(5, "En el descanso", "El equipo asiste a un boxeador durante la pausa entre asaltos", "50% 44%"),
  clubPhoto(8, "Sobre el ring", "Dos boxeadores intercambian golpes bajo la mirada del árbitro"),
  clubPhoto(2, "Contra las cuerdas", "Intercambio de golpes en la esquina azul del ring"),
  clubPhoto(4, "De cerca", "Guantes rojos y negros en primer plano durante un combate de boxeo"),
  {
    title: "Dos integrantes de Kickboxing San Javier en la esquina del ring",
    caption: "En la esquina",
    imageUrl: publicAsset("/photos/equipo-san-javier.webp"),
    position: "50% 42%",
  },
  {
    title: "Encuentro de kickboxing sobre el tatami",
    caption: "En el tatami",
    imageUrl: publicAsset("/photos/combate-en-tatami.webp"),
    position: "46% 50%",
  },
  {
    title: "Intercambio de golpes en el ring de boxeo",
    caption: "Boxeo en el ring",
    imageUrl: publicAsset("/photos/accion-en-el-ring.webp"),
    position: "60% 48%",
  },
  {
    title: "Boxeadores en guardia durante un encuentro",
    caption: "Frente a frente",
    imageUrl: publicAsset("/photos/guardia-en-el-ring.webp"),
    position: "45% 45%",
  },
  {
    title: "Preparación del deportista en la esquina",
    caption: "Antes del asalto",
    imageUrl: publicAsset("/photos/preparacion-en-la-esquina.webp"),
    position: "58% 48%",
  },
  {
    title: "Acompañamiento al deportista dentro del ring",
    caption: "Apoyo del equipo",
    imageUrl: publicAsset("/photos/acompanamiento-en-el-ring.webp"),
    position: "52% 46%",
  },
  {
    title: "Encuentro de kickboxing junto a las cuerdas",
    caption: "En competencia",
    imageUrl: publicAsset("/photos/encuentro-de-kickboxing.webp"),
    position: "48% 48%",
  },
  {
    title: "Celebración al finalizar un encuentro de kickboxing",
    caption: "Después del combate",
    imageUrl: publicAsset("/photos/celebracion-en-el-ring.webp"),
    position: "55% 46%",
  },
];
