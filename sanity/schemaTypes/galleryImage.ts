import { defineField, defineType } from "sanity";

export const galleryImage = defineType({
  name: "galleryImage",
  title: "Imagen Galeria",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Titulo", type: "string" }),
    defineField({ name: "image", title: "Imagen", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", title: "Orden", type: "number" }),
  ],
});
