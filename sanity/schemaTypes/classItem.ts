import { defineField, defineType } from "sanity";

export const classItem = defineType({
  name: "classItem",
  title: "Clase",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Titulo", type: "string" }),
    defineField({ name: "level", title: "Nivel", type: "string" }),
    defineField({ name: "schedule", title: "Dias", type: "string" }),
    defineField({ name: "hour", title: "Hora", type: "string" }),
    defineField({ name: "image", title: "Imagen", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", title: "Orden", type: "number" }),
  ],
});
