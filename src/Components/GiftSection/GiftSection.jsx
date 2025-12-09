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

  const copyToClipboard = async (text, value, index) => {
    const cleaned = text.replace(/\s/g, "");
    try {
      await navigator.clipboard.writeText(cleaned);
      setCopiedIndex(index);
      toast.success(`${value} copiado`);
      setTimeout(() => setCopiedIndex(null), 2000);
    } catch (err) {
      fallbackCopy(cleaned, value, index);
    }
  };

  const fallbackCopy = (text, value, index) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed"; // evita scroll
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();

    try {
      const ok = document.execCommand("copy");
      if (ok) {
        setCopiedIndex(index);
        toast.success(`${value} copiado`);
        setTimeout(() => setCopiedIndex(null), 2000);
      } else {
        toast.error("No se pudo copiar");
      }
    } catch (err) {
      toast.error("No se pudo copiar");
      console.error(err);
    }
    document.body.removeChild(ta);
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
              <p className={styles.detailsTitle}>Número de cuenta (BBVA):</p>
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
              <p className={styles.detailsTitle}>CCI (Otros bancos):</p>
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
