import React, { useState } from "react";
import styles from "./RsvpSection.module.css";
import { Send, Check } from "lucide-react";
import { handleConfirmar } from "./rsvpLogic";

// Props opcionales para personalizar
export default function RsvpSection({
  titulo = "Confirmación de Asistencia",
  mensaje = "Confirma tu asistencia enviando tus datos por WhatsApp.",
  numeroDestino = "51903308659",
}) {
  // Estados
  const [nombre, setNombre] = useState("");
  const [apellido, setApellido] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Prepara el manejador de eventos inyectando el estado y las funciones setter
  const confirmarHandler = handleConfirmar({
    nombre,
    apellido,
    numeroDestino,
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
              Revisa tu WhatsApp para enviar el mensaje. ¡Nos vemos pronto!
            </p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="confirmación" className={styles.confirmacionWhatsAppSection}>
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

          {/* Mensaje de nota (Ahora usa la clase .noteContainer) */}
          <div className={styles.noteContainer}>
            <p>
              Al presionar 'Enviar confirmación' serás redirigido a WhatsApp
              para enviar el mensaje.
            </p>
          </div>

          {/* Botón de envío */}
          <button
            type="submit"
            disabled={isSubmitting || !nombre.trim() || !apellido.trim()}
            className={styles.submitButton}
          >
            {isSubmitting ? (
              <span className={styles.buttonContent}>
                <span className="animate-spin">⏳</span> Enviando...
              </span>
            ) : (
              <span className={styles.buttonContent}>
                <Send className={styles.submitIcon} /> Enviar confirmación
              </span>
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
