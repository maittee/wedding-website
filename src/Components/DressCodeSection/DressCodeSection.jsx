import React from "react";
import { motion } from "framer-motion";
import { Shirt } from "lucide-react";
import styles from "./DressCodeSection.module.css";

// Componente usando desestructuración de props con valores por defecto
export default function DressCodeSection({
  titulo = "Código de vestimenta",
  estiloVestimenta = "Semi-formal/Cocktail",
  mensaje = "Su presencia es lo más importante para nosotros! Pero estaremos muy agradecidos si apoyan la combinación de colores de nuestra boda!",
  evitarColores = "¡Evitar blanco, rojo y negro!",
  indicacionesMujeres = "Ver colores en el esquema (evitar blanco, rojo y negro)",
  indicacionesHombres = "Traje oscuro (azul o gris), camisa clara, corbata opcional",
  colores = ["#d4af37", "#f5f0e8", "#5a5a5a", "#8b7355", "#e8ddd0"],
}) {
  return (
    <section id="vestimenta" className={styles.dressCodeSection}>
      <div className={styles.dressCodeContainer}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className={styles.dressCodeHeader}
        >
          {/* Icon */}
          <div className="iconWrapperOuter">
            <div className="iconWrapperInner">
              <Shirt className="appIcon" />
            </div>
          </div>

          {/* Title */}
          <h2 className={styles.dressCodeTitle}>{titulo}</h2>

          {/* Dress Code */}
          <p className={styles.estiloVestimenta}>{estiloVestimenta}</p>
          <p className={styles.aclaracion}>La ceremonia y celebración será de día al aire libre</p>
          <p className={styles.dressCodeAvoidColors}>{evitarColores}</p>

          {/* Message */}
          <p className={styles.dressCodeMessage}>{mensaje}</p>

          {/* Color palette */}
          <p classname={styles.estiloVestimenta}>Paleta de colores:</p>
          <div className={styles.colorPalette}>
            {colores.map((color, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={styles.colorSwatch}
                style={{ backgroundColor: color }}
                title={`Color sugerido: ${color}`}
              />
            ))}
          </div>

          {/* Instructions */}
          <div className={styles.instructionGrid}>
            {/* Box for Women */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className={styles.instructionCard}
            >
              <h3 className={styles.instructionTitle}>Para las mujeres</h3>
              <p className={styles.instructionText}>{indicacionesMujeres}</p>
            </motion.div>

            {/* Box for Men */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className={styles.instructionCard}
            >
              <h3 className={styles.instructionTitle}>Para los hombres</h3>
              <p className={styles.instructionText}>{indicacionesHombres}</p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
