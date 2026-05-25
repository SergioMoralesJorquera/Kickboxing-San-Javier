import { defineField, defineType } from "sanity";

export const plan = defineType({
  name: "plan",
  title: "Plan",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Nombre", type: "string" }),
    defineField({ name: "price", title: "Precio", type: "string" }),
    defineField({ name: "period", title: "Periodo", type: "string" }),
    defineField({ name: "featured", title: "Mas elegido", type: "boolean", initialValue: false }),
    defineField({ name: "features", title: "Beneficios", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "order", title: "Orden", type: "number" }),
  ],
});
