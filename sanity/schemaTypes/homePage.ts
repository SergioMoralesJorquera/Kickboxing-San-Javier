import { defineField, defineType } from "sanity";

export const homePage = defineType({
  name: "homePage",
  title: "Pagina Inicio",
  type: "document",
  fields: [
    defineField({ name: "eyebrow", title: "Texto superior", type: "string" }),
    defineField({ name: "title", title: "Titulo principal", type: "string" }),
    defineField({ name: "highlight", title: "Texto destacado amarillo", type: "string" }),
    defineField({ name: "subtitle", title: "Subtitulo", type: "string" }),
    defineField({ name: "primaryButton", title: "Boton principal", type: "string" }),
    defineField({ name: "secondaryButton", title: "Boton secundario", type: "string" }),
    defineField({ name: "heroImage", title: "Imagen hero", type: "image", options: { hotspot: true } }),
  ],
  preview: {
    prepare: () => ({ title: "Pagina Inicio" }),
  },
});
