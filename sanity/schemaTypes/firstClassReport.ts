import { defineField, defineType } from "sanity";

export const firstClassReport = defineType({
  name: "firstClassReport",
  title: "Primeras clases confirmadas",
  type: "document",
  fields: [
    defineField({
      name: "date",
      title: "Fecha de la clase",
      description: "Usa un registro por día y actualízalo si cambian los cupos confirmados.",
      type: "date",
      validation: (rule) => rule.required(),
    }),
    defineField({
      name: "count",
      title: "Total de primeras clases confirmadas desde la web",
      description: "Cuenta solo los cupos acordados con el entrenador. Las consultas por WhatsApp quedan fuera del total.",
      type: "number",
      validation: (rule) => rule.required().integer().min(0),
    }),
  ],
  orderings: [{ title: "Más recientes", name: "dateDesc", by: [{ field: "date", direction: "desc" }] }],
  preview: {
    select: { date: "date", count: "count" },
    prepare({ date, count }) {
      return {
        title: date?.split("-").reverse().join("/") || "Sin fecha",
        subtitle: count === 1 ? "1 primera clase confirmada" : `${count ?? 0} primeras clases confirmadas`,
      };
    },
  },
});
