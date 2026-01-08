import React from "react";
import { motion } from "framer-motion";
import {
  MapPin,
  Clock,
  Calendar,
  ExternalLink,
  CalendarHeart,
} from "lucide-react";
import styles from "./ItinerarySection.module.css";

const defaultEvents = [
  {
    tipo: "Ceremonia Civil",
    fecha: "17 abril 2026",
    hora: "10:00",
    lugar: "Municipalidad Provincial del Callao",
     direccion: "Jr. Paz Soldán 252, Callao 07021",
     mapUrl: "https://www.google.com/maps/place/Municipalidad+Provincial+del+Callao/@-12.0635079,-77.147223,354m/data=!3m1!1e3!4m12!1m5!3m4!2zMTLCsDAzJzQ4LjciUyA3N8KwMDgnNTAuMiJX!8m2!3d-12.0635278!4d-77.1472778!3m5!1s0x9105cb9e0d061525:0x4be5d00f6ed70e08!8m2!3d-12.063538!4d-77.1472614!16s%2Fg%2F1hdyydhz3?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D",
  },
  {
    tipo: "Fiesta de Casamiento",
    fecha: "18 abril 2026",
    hora: "12:00",
    lugar: "Salon de Eventos",
    direccion: "Las Begonias 280, 15472 Chaclacayo, Lima",
    mapUrl:
      "https://www.google.com/maps/place/Las+Begonias+280,+Chaclacayo+15472,+Per%C3%BA/@-11.9686357,-76.7431681,72m/data=!3m1!1e3!4m6!3m5!1s0x9105e8cfa828d1bb:0x9005e5e6ebab2635!8m2!3d-11.968435!4d-76.7428866!16s%2Fg%2F11h_46b9g3?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D",
  },
];
export default function ItinerarySection({ eventos = defaultEvents }) {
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
          {/* Icon */}
          <div className="iconWrapperOuter">
            <div className="iconWrapperInner">
              <CalendarHeart className="appIcon" />
            </div>
          </div>

          {/* Title */}
          <h2 className={styles.title}>Itinerario</h2>

          {/* Message */}
          <p className={styles.message}>
            No queremos que te pierdas nuestra boda por nada del mundo. Aquí
            podrás consultar siempre el itinerario del civil y de la celebración.
          </p>
        </motion.div>

        <div className={styles.eventsGrid}>
          {eventos.map(
            (
              evento,
              index // Usamos 'eventos' directamente
            ) => (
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
                {evento?.direccion && (
                  <p className={styles.locationAddress}>
                    <MapPin className={styles.addressIcon} />
                    {evento.direccion}
                  </p>
                )}
                </div>
                {evento?.mapUrl && (
                  <button
                    type="button"
                    className={styles.mapButton}
                    onClick={() => {
                      // Abre el mapa solo si mapUrl es válido y no es solo el placeholder "#"
                      if (evento.mapUrl && evento.mapUrl !== "#") {
                        window.open(evento.mapUrl, "_blank");
                      } else {
                        console.log("URL del mapa no disponible.");
                      }
                    }}
                  >
                    <MapPin className={styles.mapButtonIconLeft} />
                    Ver mapa
                    <ExternalLink className={styles.mapButtonIconRight} />
                  </button>
                )}
              </motion.div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
