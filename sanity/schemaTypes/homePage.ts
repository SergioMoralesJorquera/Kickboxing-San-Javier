import { defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Pagina Inicio",
  type: "document",
  fields: [
    defineField({ name: "subtitle", title: "Subtitulo", type: "string" }),
    defineField({
      name: "firstClassVisit",
      title: "Datos de la primera clase",
      description: "Completa los datos confirmados. Si falta alguno, la web invitará a consultarlo.",
      type: "object",
      fields: [
        defineField({
          name: "schedule",
          title: "Horario",
          description: "Indica los días y horas vigentes para quienes vienen por primera vez.",
          type: "string",
        }),
        defineField({
          name: "price",
          title: "Valor de la primera clase",
          description: "Indica el precio de la primera clase o si es gratuita.",
          type: "string",
        }),
        defineField({
          name: "equipment",
          title: "Qué llevar",
          description: "Indica qué ropa o equipo deben llevar y qué facilita el club.",
          type: "text",
          rows: 2,
        }),
      ],
    }),
    defineField({
      name: "firstClassFaqs",
      title: "Preguntas sobre la primera clase",
      description: "Añade respuestas confirmadas sobre experiencia, edades, equipo y dinámica de la clase. Si se deja vacío, la web orienta a consultar por WhatsApp.",
      type: "array",
      validation: (rule) => rule.max(6),
      of: [{
        type: "object",
        name: "firstClassQuestion",
        fields: [
          defineField({ name: "question", title: "Pregunta", type: "string", validation: (rule) => rule.required() }),
          defineField({ name: "answer", title: "Respuesta confirmada", type: "text", rows: 3, validation: (rule) => rule.required() }),
        ],
        preview: { select: { title: "question", subtitle: "answer" } },
      }],
    }),
    defineField({
      name: "trainingVideo",
      title: "Video de entrenamiento",
      type: "file",
      options: { accept: "video/mp4,video/webm" },
      description: "Sube un video breve de una clase en formato MP4 o WebM con permiso de las personas que aparecen.",
    }),
    defineField({
      name: "trainingCaptions",
      title: "Subtítulos en español",
      type: "file",
      options: { accept: ".vtt,text/vtt" },
      description: "Si hay voces o indicaciones, añade los subtítulos del video en formato WebVTT (.vtt).",
    }),
    // Keep previously published values in Sanity while the layout supplies the new hero.
    defineField({ name: "eyebrow", type: "string", hidden: true }),
    defineField({ name: "title", type: "string", hidden: true }),
    defineField({ name: "highlight", type: "string", hidden: true }),
    defineField({ name: "primaryButton", type: "string", hidden: true }),
    defineField({ name: "secondaryButton", type: "string", hidden: true }),
    defineField({ name: "heroImage", type: "image", options: { hotspot: true }, hidden: true }),
  ],
  preview: {
    prepare: () => ({ title: "Pagina Inicio" }),
  },
});
