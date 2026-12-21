import { useState } from "react";
import type { ClassItem, TrainingPlan } from "../lib/training";
import Icon from "./Icon";
import RingClock from "./RingClock";
import MobileEnrollment from "./MobileEnrollment";
import styles from "./EnrollmentSection.module.css";

function classLabel(item: ClassItem) {
  return [item.title, item.level?.trim()].filter(Boolean).join(" · ");
}

function classTime(item: ClassItem) {
  return [item.schedule?.trim(), item.hour?.trim()].filter(Boolean).join(" ");
}

function describePlan(plan: TrainingPlan, clubRates: boolean) {
  const price = plan.price?.trim();
  const period = plan.period?.trim();
  const amount = clubRates && price ? `${price} CLP` : price;
  const billing = period === "mes" ? " al mes" : period ? ` (${period})` : "";
  return `«${plan.name}»${amount ? ` de ${amount}${billing}` : ""}`;
}

type EnrollmentProps = {
  classes: ClassItem[];
  plans: TrainingPlan[];
  showClubRates: boolean;
  whatsappNumber: string;
  selected: ClassItem | undefined;
  setSelected: (item: ClassItem | undefined) => void;
  filter: string;
  setFilter: (value: string) => void;
};

export default function EnrollmentSection({
  classes, plans, showClubRates, whatsappNumber, selected, setSelected, filter, setFilter,
}: EnrollmentProps) {
  const [chosenPlan, setPlan] = useState<TrainingPlan>();
  const plan = chosenPlan && plans.find((item) => item.name === chosenPlan.name && item.period === chosenPlan.period);
  const whatsapp = (message: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

  const disciplines = Array.from(new Set(classes.map((item) => item.title.trim())));
  const days = new Map<string, ClassItem[]>();
  for (const item of classes) {
    if (filter && item.title.trim() !== filter) continue;
    const day = item.schedule?.trim() || "Día por consultar";
    if (!days.has(day)) days.set(day, []);
    days.get(day)!.push(item);
  }

  const time = selected ? classTime(selected) : "";
  const session = selected
    ? `la clase de ${classLabel(selected)}${time ? ` (${time})` : ""}`
    : `mi primera clase${filter ? ` de ${filter}` : ""}`;
  const rate = plan ? describePlan(plan, showClubRates) : "";
  const classMessage = `Hola, ¿hay cupo para ${session}?${plan ? ` Me interesa la opción ${rate}.` : ""}`;
  const planMessage = `Hola, me interesa ${plan ? `la opción ${rate}` : "conocer los planes de entrenamiento"}.` +
    (selected ? ` ¿Hay cupo para ${session}?` : plan ? " ¿Cómo puedo inscribirme?" : " ¿Me ayudan a elegir?");

  return (
    <section className={`section ${styles.enrollment}`} aria-label="Horarios y planes de entrenamiento">
      <div className={`container ${styles.columns}`}>
        <section id="clases" className={styles.agenda} aria-labelledby="class-schedule-title">
          <div className={styles.heading}>
            <h2 id="class-schedule-title" className="content-title">Horarios <span>de clases</span></h2>
          </div>

          {disciplines.length > 1 && (
            <div className={styles.filters} role="group" aria-label="Filtrar por disciplina">
              {["", ...disciplines].map((discipline) => (
                <button
                  key={discipline}
                  type="button"
                  aria-pressed={filter === discipline}
                  onClick={() => {
                    setFilter(discipline);
                    if (discipline && selected?.title.trim() !== discipline) setSelected(undefined);
                  }}
                >
                  {discipline || "Todas"}
                </button>
              ))}
            </div>
          )}

          <div className={styles.week} role="radiogroup" aria-label="Elige un horario">
            {Array.from(days, ([day, items]) => (
              <div key={day} className={styles.day}>
                <h3>{day}</h3>
                {items.map((item, index) => (
                  <label key={index} className={styles.slot}>
                    <input
                      type="radio" name="class-slot" checked={selected === item}
                      value={`${classLabel(item)} · ${classTime(item)}`}
                      onChange={() => setSelected(item)}
                      aria-label={`${day}, ${item.hour || "hora por consultar"}, ${classLabel(item)}`}
                    />
                    <span className={styles.hour} data-sport={item.title}><RingClock hour={item.hour} /></span>
                    <span>{classLabel(item)}</span>
                  </label>
                ))}
              </div>
            ))}
          </div>
          <div className={styles.classAction}>
            <a
              className={`button button-yellow ${styles.action}`}
              href={whatsapp(classMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-trial-action=""
            >
              <Icon name="whatsapp" />
              <span aria-live="polite" aria-atomic="true">{selected ? `Consultar cupo · ${time || selected.title}` : "Consultar cupos por WhatsApp"}</span>
            </a>
          </div>
        </section>

        <section id="planes" className={styles.planPanel} aria-labelledby="training-plans-title">
          <div className={styles.heading}>
            <h2 id="training-plans-title" className="content-title">Planes y <span>precios</span></h2>
          </div>
          <div className={styles.pricing} data-trial-action="">
            <div role="radiogroup" aria-label="Elige un plan">
              {plans.map((item, index) => (
                <div key={`${item.name}-${index}`}>
                  {showClubRates && index === 1 && <h3 className={styles.monthly}>Mensualidades <span>CLP</span></h3>}
                  <label className={`${styles.plan} ${showClubRates && index === 0 ? styles.single : ""}`}>
                    <input type="radio" name="training-plan" value={item.name} checked={plan === item} onChange={() => setPlan(item)} />
                    <span>
                      {item.name}
                      {item.featured && <small className={styles.featured}>Destacado</small>}
                      {item.features?.map((feature) => feature.trim() && <small key={feature}>{feature}</small>)}
                    </span>
                    <span className={styles.price}>
                      {item.price?.trim() ? <strong>{item.price}</strong> : "Por consultar"}
                      {!showClubRates && item.period && <small>{item.period}</small>}
                    </span>
                  </label>
                </div>
              ))}
            </div>
            {showClubRates && (
              <p className={styles.invitation}>
                <Icon name="check" />
                <span>Todos los planes incluyen invitación al <strong>sparring de los viernes.</strong></span>
              </p>
            )}
            <a
              className={`button button-outline ${styles.action}`}
              href={whatsapp(planMessage)}
              target="_blank"
              rel="noopener noreferrer"
              data-trial-action=""
            >
              <Icon name="whatsapp" />
              <span aria-live="polite" aria-atomic="true">{plan ? `Consultar · ${plan.name}` : "Consultar planes por WhatsApp"}</span>
            </a>
          </div>
        </section>
      </div>
      <MobileEnrollment
        whatsappUrl={whatsapp(plan && !selected && !filter ? planMessage : classMessage)}
        selection={time || plan?.name}
      />
    </section>
  );
}
