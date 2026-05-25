import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configuracion Sitio",
  type: "document",
  fields: [
    defineField({ name: "phone", title: "Telefono", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "address", title: "Direccion", type: "string" }),
    defineField({ name: "hours", title: "Horarios", type: "string" }),
    defineField({ name: "mapQuery", title: "Busqueda mapa", type: "string" }),
  ],
});
