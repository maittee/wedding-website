import React, { useState } from "react";
import styles from "./RsvpSection.module.css";
import { Send, Check, Hourglass } from "lucide-react";
import { handleConfirmar } from "./rsvpLogic";

// Props opcionales para personalizar
export default function RsvpSection({
  titulo = "Confirmación de Asistencia",
  mensaje = "Confirma tu asistencia enviando tus datos por WhatsApp.",
  numeroDestino = "",
}) {
  // Estados
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [respuesta, setRespuesta] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Prepara el manejador de eventos inyectando el estado y las funciones setter
  const confirmarHandler = handleConfirmar({
    nombre,
    apellido,
    numeroDestino,
    respuesta,
    setIsSubmitting,
    setIsSubmitted,
  });

  if (isSubmitted) {
    return (
      <section id="confirmación" className={styles.confirmacionWhatsAppSection}>
        <div className={styles.maxWidthContainer}>
          <div className={styles.successCard}>
            <div className={styles.successIconContainer}>
              <Check className={styles.successIcon} />
            </div>
            <h3 className={styles.successTitle}>¡Gracias por confirmar!</h3>
            <p className={styles.successMessage}>
              Revisa tu WhatsApp para enviar el mensaje.
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="confirmacion" className={styles.confirmacionWhatsAppSection}>
      <div className={styles.maxWidthContainer}>
        {/* Título y Mensaje */}
        <div className={styles.headerContainer}>
          <h2 className={styles.sectionTitle}>{titulo}</h2>
          <p className={styles.sectionDescription}>{mensaje}</p>
        </div>

        {/* Formulario */}
        <form onSubmit={confirmarHandler} className={styles.whatsappForm}>
          {/* Campos de Nombre y Apellido */}
          <div className={styles.nameFieldsContainer}>
            <div>
              <label htmlFor="nombre" className={styles.formLabel}>
                Nombre *
              </label>
              <input
                id="nombre"
                type="text"
                required
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                className={styles.formInput}
                placeholder="Tu nombre"
              />
            </div>
            <div>
              <label htmlFor="apellido" className={styles.formLabel}>
                Apellido *
              </label>
              <input
                id="apellido"
                type="text"
                required
                value={apellido}
                onChange={(e) => setApellido(e.target.value)}
                className={styles.formInput}
                placeholder="Tu apellido"
              />
            </div>
          </div>

          {/* Respuesta */}
          <p className={styles.formLabel}>Respuesta *</p>
          <div className={styles.radioButtonOptions}>
            <label>
              <input
                type="radio"
                name="confirmacion"
                required
                value="si"
                checked={respuesta === "si"}
                onChange={(e) => setRespuesta(e.target.value)}
              />
              Sí, asistiré
            </label>
            <br />
            <label>
              <input
                type="radio"
                name="confirmacion"
                value="no"
                checked={respuesta === "no"}
                onChange={(e) => setRespuesta(e.target.value)}
              />
              No podré asistir
            </label>
          </div>

          {/* Mensaje de nota */}
          <div className={styles.noteContainer}>
            <p>
              Al presionar 'Enviar respuesta' serás redirigido a WhatsApp para
              enviar el mensaje.
            </p>
          </div>

          {/* Botón de envío */}
          <button
            type="submit"
            disabled={
              isSubmitting || !nombre.trim() || !apellido.trim() || !respuesta
            }
            className={styles.submitButton}
          >
            {isSubmitting ? (
              <span className={styles.buttonContent}>
                <span className={styles.hourglass}>
                  <Hourglass></Hourglass>
                </span>
                Enviando...
              </span>
            ) : (
              <span className={styles.buttonContent}>
                <Send className={styles.submitIcon} /> Enviar respuesta
              </span>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
