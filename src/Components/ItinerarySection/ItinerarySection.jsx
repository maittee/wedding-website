import React from "react";
import { motion } from "framer-motion";
import { MapPin, Clock, Calendar, ExternalLink } from "lucide-react";
import styles from "./ItinerarySection.module.css";

export default function ItinerarySection({ eventos }) {
  const eventsToDisplay = eventos || [];

  return (
    <section id="itinerario" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.header}
        >
          <h2 className={styles.title}>Itinerario</h2>
          <p className={styles.subtitle}>
            No queremos que te pierdas el matrimonio por nada del mundo. Aquí
            podrás consultar siempre el itinerario del civil y de la fiesta.{" "}
          </p>
        </motion.div>

        <div className={styles.eventsGrid}>
          {eventsToDisplay.map((evento, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={styles.eventCard}
            >
              {/* Event type */}
              <h3 className={styles.eventType}>{evento.tipo}</h3>

              {/* Date */}
              <div className={styles.dateWrapper}>
                <Calendar className={styles.dateIcon} />
                <span className={styles.dateText}>{evento.fecha}</span>
              </div>

              {/* Time */}
              <div className={styles.timeWrapper}>
                <Clock className={styles.timeIcon} />
                <span className={styles.timeText}>{evento.hora}</span>
              </div>

              {/* Location */}
              <div className={styles.locationWrapper}>
                <p className={styles.locationTitle}>{evento.lugar}</p>
                <p className={styles.locationAddress}>
                  <MapPin className={styles.addressIcon} />
                  {evento.direccion}
                </p>
              </div>

              <button
                type="button"
                className={styles.mapButton}
                onClick={() => window.open(evento.mapUrl, "_blank")}
              >
                <MapPin className={styles.mapButtonIconLeft} />
                Ver mapa
                <ExternalLink className={styles.mapButtonIconRight} />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
