import { defineField, defineType } from "sanity";

export const coach = defineType({
  name: "coach",
  title: "Entrenador",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nombre", type: "string" }),
    defineField({ name: "role", title: "Rol", type: "string" }),
    defineField({ name: "bio", title: "Descripcion", type: "text" }),
    defineField({ name: "image", title: "Foto", type: "image", options: { hotspot: true } }),
    defineField({ name: "order", title: "Orden", type: "number" }),
  ],
});
