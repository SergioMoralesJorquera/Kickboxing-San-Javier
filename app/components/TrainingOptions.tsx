"use client";

import Image from "next/image";
import { useState } from "react";
import { firstVisitPhoto } from "../lib/local-photos";
import { individualClassPrice, type ClassItem, type TrainingPlan } from "../lib/training";
import EnrollmentSection from "./EnrollmentSection";
import Icon from "./Icon";
import RingClock from "./RingClock";
import styles from "./TrainingOptions.module.css";

export type FirstClassVisit = {
  schedule?: string | null;
  price?: string | null;
  equipment?: string | null;
};

type TrainingProps = {
  classes: ClassItem[];
  plans: TrainingPlan[];
  showClubRates: boolean;
  whatsappNumber: string;
  visit?: FirstClassVisit | null;
  address: string;
};

export default function TrainingOptions({ visit, address, ...enrollment }: TrainingProps) {
  const [chosenClass, setSelected] = useState<ClassItem>();
  const [filter, setFilter] = useState("");
  const { classes, plans, whatsappNumber } = enrollment;
  const selected = chosenClass && classes.find((item) =>
    item.title === chosenClass.title && item.level === chosenClass.level &&
    item.schedule === chosenClass.schedule && item.hour === chosenClass.hour
  );
  const options = classes.filter(({ title, schedule, hour, level }) =>
    title.trim().toLowerCase() === "kickboxing" && schedule && hour && !level?.trim()
  );
  const selectedVisit = selected && options.includes(selected) ? selected : null;
  const firstPrice = visit?.price?.trim() || individualClassPrice(plans);
  const message = selectedVisit
    ? `Hola, quiero ir a mi primera clase de kickboxing el ${selectedVisit.schedule?.toLowerCase()} a las ${selectedVisit.hour}. ¿Hay cupo?`
    : "Hola, quiero coordinar mi primera clase de kickboxing. ¿Qué horarios tienen cupos esta semana?";

  return (
    <>
      <section id="primera-clase" className={`section ${styles.first}`} aria-labelledby="first-class-title">
        <div className={`container ${styles.layout}`}>
          <div className={styles.frame}>
            <div className={`${styles.image} ring-photo`}>
              <Image src={firstVisitPhoto.imageUrl} alt={firstVisitPhoto.title} fill
                sizes="(max-width: 760px) 100vw, (min-width: 1392px) 620px, 47vw"
                style={{ objectPosition: firstVisitPhoto.position }} />
            </div>
            <a href="#contacto"><Icon name="pin" />{address}<Icon name="arrow" /></a>
          </div>
          <div className={styles.content}>
            <p className="section-kicker">Para principiantes</p>
            <h2 className="content-title" id="first-class-title">Tu primera <span>clase</span></h2>
            <p>¿Empiezas desde cero? Elige un horario y confirma tu cupo con el entrenador por WhatsApp.</p>
            <ul className={styles.info} role="list">
              <li>
                <Icon name="tag" />
                <div><span>Clase individual</span>
                  {firstPrice || <a href="#planes">Ver precios</a>}
                </div>
              </li>
              <li><Icon name="bag" /><div><span>Qué llevar</span>{visit?.equipment?.trim() || "Guantes y vendas"}</div></li>
            </ul>
            {visit?.schedule?.trim() ? <p>{visit.schedule}</p> : options.length > 0 && (
              <fieldset>
                <legend>Horarios de kickboxing</legend>
                <div className={styles.options}>
                  {options.map((item, index) => (
                    <label key={index} className={styles.option}>
                      <input
                        type="radio" name="first-visit" checked={item === selectedVisit}
                        value={`${item.title} · ${item.schedule} ${item.hour}`}
                        aria-label={`${item.schedule} a las ${item.hour}`}
                        onChange={() => { setSelected(item); setFilter(""); }}
                      />
                      <span>{item.schedule}</span>
                      <strong><RingClock hour={item.hour} /></strong>
                      <Icon name="check" />
                    </label>
                  ))}
                </div>
              </fieldset>
            )}
            <div className={styles.buttons}>
              <a className="button button-yellow" data-trial-action=""
                href={`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`}
                target="_blank" rel="noopener noreferrer">
                <Icon name="whatsapp" />
                <span aria-live="polite">{selectedVisit ? `Consultar cupo · ${selectedVisit.schedule} ${selectedVisit.hour}` : "Consultar mi primera clase"}</span>
              </a>
              <a href="#clases">Ver todas las clases<Icon name="arrow" /></a>
            </div>
          </div>
        </div>
      </section>
      <EnrollmentSection {...enrollment} selected={selected} setSelected={setSelected} filter={filter} setFilter={setFilter} />
    </>
  );
}
