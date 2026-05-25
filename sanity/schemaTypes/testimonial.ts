import { defineField, defineType } from "sanity";

export const testimonial = defineType({
  name: "testimonial",
  title: "Testimonio",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nombre", type: "string" }),
    defineField({ name: "text", title: "Texto", type: "text" }),
    defineField({ name: "stars", title: "Estrellas", type: "number", initialValue: 5 }),
    defineField({ name: "order", title: "Orden", type: "number" }),
  ],
});
