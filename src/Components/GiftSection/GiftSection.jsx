import React from "react";
import { motion } from "framer-motion";
import { Gift, Copy, Check } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import styles from "./GiftSection.module.css";

export default function GiftsSection({
  titulo = "Regalos",
  mensaje = `El mejor regalo es compartir este momento con ustedes. Si desean acompañarnos con un obsequio, 
  pueden hacerlo mediante una transferencia. Nos ayudará a hacer realidad nuestra luna de miel soñada ♡`,
  cuentas = [],
}) {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboard = (text, value, index) => {
    // Elimina espacios antes de copiar
    document.execCommand("copy", false, text.replace(/\s/g, ""));
    setCopiedIndex(index);
    toast.success(`${value} copiado`);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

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
          <div className={styles.iconWrapperOuter}>
            <div className={styles.iconWrapperInner}>
              <Gift className={styles.giftIcon} />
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
              {/* Name */}
              <h3 className={styles.accountName}>{cuenta.nombre}</h3>
              <h3 className={styles.virtualWalletName}>
                {cuenta.billeteraVirtual}
              </h3>
              {/* QR Code */}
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
              <p className={styles.detailsTitle}>CCI:</p>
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
        <div className={styles.separatorWrapper}>
          <div className={styles.separator}>
            <span className={styles.line} />
            <span className={styles.dot} />
            <span className={styles.line} />
          </div>
        </div>
      </div>
    </section>
  );
}
