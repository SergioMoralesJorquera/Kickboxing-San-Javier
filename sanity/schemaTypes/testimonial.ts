import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonio",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nombre", type: "string", validation: (rule) => rule.required() }),
    defineField({ name: "text", title: "Testimonio", type: "text", validation: (rule) => rule.required() }),
    defineField({
      name: "image",
      title: "Foto del alumno",
      type: "image",
      options: { hotspot: true },
      description: "Sube una foto solo si tienes permiso para publicarla. El testimonio también se puede mostrar sin foto.",
      fields: [
        defineField({
          name: "authorized",
          title: "Tengo autorización para publicar esta foto",
          type: "boolean",
          initialValue: false,
        }),
      ],
    }),
    defineField({
      name: "stars",
      title: "Estrellas",
      type: "number",
      description: "Déjalo en blanco si el alumno no indicó una puntuación.",
      validation: (rule) => rule.integer().min(1).max(5),
    }),
    defineField({ name: "order", title: "Orden", type: "number" }),
  ],
});
