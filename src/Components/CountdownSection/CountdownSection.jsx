import React from "react";
import { motion } from "framer-motion";
import { Calendar } from "lucide-react";
import { useCountdownLogic } from "./useCountdown";
import styles from "./CountdownSection.module.css";

export default function CountdownSection({
  weddingDate = "2026-04-18",
  backgroundImage = "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&q=80",
}) {
  const { timeLeft, timeUnits, formatDate } = useCountdownLogic(weddingDate);

  return (
    <section
      className={styles.countdownSection}
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      {/* Background Overlay */}
      <div className={styles.countdownOverlay} />

      {/* Content */}
      <div className={styles.countdownContentWrapper}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* Countdown Numbers Grid */}
          <div className={styles.countdownGrid}>
            {timeUnits.map((unit, index) => (
              <motion.div
                key={unit.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={styles.countdownUnitCard}
              >
                <div className={styles.countdownValue}>
                  {String(unit.value).padStart(2, "0")}
                </div>
                <div className={styles.countdownLabel}>{unit.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Save the date */}
          <div className={styles.dateInfoContainer}>
            <Calendar className={styles.dateIcon} />
            <span className={styles.dateText}>Reserve la fecha</span>
            <span className={styles.dateDisplay}>
              {formatDate(weddingDate)}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
