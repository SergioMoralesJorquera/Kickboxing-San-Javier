import { individualClassPrice, type ClassItem, type TrainingPlan } from "../lib/training";
import type { FirstClassVisit } from "./TrainingOptions";
import Icon from "./Icon";
import styles from "./FirstClassQuestions.module.css";

export type FirstClassQuestion = {
  _key?: string;
  question?: string;
  answer?: string;
};

type Props = {
  items?: FirstClassQuestion[];
  visit?: FirstClassVisit | null;
  whatsappUrl: string;
  classes: ClassItem[];
  plans: TrainingPlan[];
  clubRates: boolean;
  address: string;
};

export default function FirstClassQuestions({ items, visit, whatsappUrl, classes, plans, clubRates, address }: Props) {
  const kids = classes.find((item) => /niñ/i.test(item.title) && item.schedule && item.hour);
  const price = individualClassPrice(plans);
  const sparring = classes.find((item) => item.title.trim().toLowerCase() === "sparring");
  const confirmed = items?.filter((item) => item.question?.trim() && item.answer?.trim());
  const defaults: FirstClassQuestion[] = [
    { question: "¿Puedo empezar sin experiencia?", answer: "Sí, recibimos principiantes. Elige un horario de kickboxing y confirma tu cupo por WhatsApp antes de ir." },
    { question: "¿Qué necesito llevar?", answer: visit?.equipment?.trim() || "Trae guantes y vendas para entrenar. Si te falta alguno, consulta con el entrenador antes de comprarlo." },
    ...(price ? [{ question: "¿Puedo tomar una clase sin pagar el mes?", answer: `Sí. La clase individual cuesta ${price}. También puedes elegir una mensualidad según cuántos días quieras entrenar.` }] : []),
    ...(kids ? [{ question: "¿Cuándo hay kickboxing para niños?", answer: `La clase es los ${kids.schedule?.toLowerCase()} a las ${kids.hour}. Confirma con la escuela si el grupo corresponde a la edad de tu hijo o hija.` }] : []),
    ...(clubRates && sparring?.schedule && sparring.hour ? [{ question: "¿Los planes incluyen sparring?", answer: `Sí. Todos los planes incluyen una invitación al sparring de los ${sparring.schedule.toLowerCase()} a las ${sparring.hour}.` }] : []),
    { question: "¿Dónde entrenamos?", answer: `Entrenamos en ${address}. En Contacto puedes abrir la ruta en Google Maps.` },
  ];
  const questions = confirmed?.length ? confirmed : defaults;

  return (
    <section className={`section ${styles.faq}`} id="preguntas" aria-labelledby="faq-title">
      <div className={`container ${styles.layout}`}>
        <div>
          <h2 id="faq-title" className="content-title">Preguntas <span>frecuentes</span></h2>
          <a className="text-link" href={whatsappUrl} data-trial-action="" target="_blank" rel="noopener noreferrer">
            <Icon name="whatsapp" /> Hacer otra pregunta
          </a>
        </div>
        <div className={styles.questions}>
          {questions.map((item, index) => (
            <details key={item._key || item.question} className={styles.question}>
              <summary>
                <span aria-hidden="true" className={styles.number}>{String(index + 1).padStart(2, "0")}</span>
                {item.question}
                <span className={styles.indicator} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
