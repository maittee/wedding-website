// GiftsSection.jsx
import React from "react";
import { motion } from "framer-motion";
import { Gift, Copy, Check } from "lucide-react";
import styles from "./GiftSection.module.css";
import { useCopyToClipboardLogic } from "./copyToClipboard"; // Asegúrate de que la ruta sea correcta

export default function GiftsSection({
  titulo = "Regalos",
  mensaje = `El mejor regalo es compartir este momento con ustedes. Si desean acompañarnos con un obsequio, 
	pueden hacerlo mediante una transferencia. Nos ayudará a hacer realidad nuestra luna de miel soñada ♡`,
  cuentas = [],
}) {
  // 💡 Usar el custom hook que contiene el estado y la lógica de copiado
  const [copiedIndex, copyToClipboard] = useCopyToClipboardLogic();

  return (
    <section id="regalos" className={styles.section}>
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
              <Gift className="appIcon" />
            </div>
          </div>

          {/* Title */}
          <h2 className={styles.title}>{titulo}</h2>

          {/* Message */}
          <p className={styles.message}>{mensaje}</p>
        </motion.div>

        {/* Bank accounts */}
        <div className={styles.accountsGrid}>
          {cuentas.map((cuenta, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
              className={styles.accountCard}
            >
              {/* Name and Virtual Wallet */}
              <h3 className={styles.accountName}>{cuenta.nombre}</h3>
              <h3 className={styles.virtualWalletName}>
                {cuenta.billeteraVirtual}
              </h3>
              {/* ... (QR Code logic is unchanged) ... */}
              {cuenta.qrImage ? (
                <div className={styles.qrContainer}>
                  <img
                    src={cuenta.qrImage}
                    alt={`QR de ${cuenta.nombre}`}
                    className={styles.qrImage}
                  />
                </div>
              ) : (
                <div className={styles.qrPlaceholder}>
                  <p className={styles.placeholderText}>Agregar imagen QR</p>
                </div>
              )}

              {/* Celular */}
              <p className={styles.accountNumberText}>{cuenta.celular}</p>

              {/* Bank */}
              <p className={styles.bankName}>{cuenta.banco}</p>

              {/* -------------------- Número de Cuenta -------------------- */}
              <p className={styles.detailsTitle}>Número de cuenta:</p>
              <div className={styles.accountNumberWrapper}>
                <span className={styles.accountNumberText}>
                  {cuenta.numeroCuenta}
                </span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      cuenta.numeroCuenta,
                      "Número de cuenta",
                      // Usamos un índice par único para el Número de Cuenta
                      index * 2
                    )
                  }
                  className={styles.copyButton}
                  title="Copiar número de cuenta"
                >
                  {copiedIndex === index * 2 ? (
                    <Check className={styles.copyIcon} />
                  ) : (
                    <Copy className={styles.copyIcon} />
                  )}
                </button>
              </div>

              {/* -------------------- CCI -------------------- */}
              <p className={styles.detailsTitle}>CCI (Desde otros bancos):</p>
              <div className={styles.accountNumberWrapper}>
                <span className={styles.accountNumberText}>{cuenta.cci}</span>
                <button
                  onClick={() =>
                    copyToClipboard(
                      cuenta.cci,
                      "CCI",
                      // Usamos un índice impar único para el CCI
                      index * 2 + 1
                    )
                  }
                  className={styles.copyButton}
                  title="Copiar CCI"
                >
                  {copiedIndex === index * 2 + 1 ? (
                    <Check className={styles.copyIcon} />
                  ) : (
                    <Copy className={styles.copyIcon} />
                  )}
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Decorative line */}
        <div className="separatorWrapper">
          <div className="separator">
            <span className="line" />
            <span className="dot" />
            <span className="line" />
          </div>
        </div>
      </div>
    </section>
  );
}
