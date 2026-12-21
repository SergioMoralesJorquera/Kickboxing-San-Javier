import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Configuracion Sitio",
  type: "document",
  fields: [
    defineField({ name: "phone", title: "Telefono", type: "string" }),
    defineField({ name: "whatsapp", title: "WhatsApp", type: "string" }),
    defineField({ name: "email", title: "Email", type: "string" }),
    defineField({ name: "address", title: "Dirección del recinto", type: "string", description: "Indica calle, número y comuna del lugar donde se realizan las clases." }),
    defineField({ name: "hours", title: "Horarios", type: "string" }),
    defineField({ name: "mapQuery", title: "Ubicación exacta en Google Maps", type: "string", description: "Puedes usar el nombre del recinto con la comuna, la dirección completa o coordenadas en formato latitud, longitud." }),
  ],
});
