import React from "react";
import { motion } from "framer-motion";
import styles from "./WelcomeSection.module.css";

export default function WelcomeSection({
  titulo = "¡Bienvenid@s!",
  subtitulo = "¡Adivina! ¡Nos casamos!",
  mensaje = "¡Estamos súper felices! Queremos que seas parte de este momento tan especial. Se viene una fiesta inolvidable, con mucha alegría y amor ♡",
}) {
  return (
    <section id="bienvenida" className={styles.section}>
      <div className={styles.container}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Title */}
          <h2 className={styles.title}>{titulo}</h2>

          {/* Subtitle */}
          <p className={styles.subtitle}>{subtitulo}</p>

          {/* Message */}
          <p className={styles.message}>{mensaje}</p>

          {/* Decorative line */}
          <div className={styles.lineWrapper}>
            <div className={styles.lineContent}>
              <span className={styles.lineSegment} />
              <span className={styles.lineDot} />
              <span className={styles.lineSegment} />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
