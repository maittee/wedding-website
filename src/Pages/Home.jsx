import React from "react";
import WelcomeSection from "../Components/WelcomeSection/WelcomeSection.jsx";
import ItinerarySection from "../Components/ItinerarySection/ItinerarySection.jsx";
import GiftSection from "../Components/GiftSection/GiftSection.jsx";
import * as weddingConfig from "../data/wedding_config.js";
import styles from "./Home.module.css";

export default function Home() {
  // Información de los novios
  const nombreNovia = "Maite";
  const nombreNovio = "Lucas";

  return (
    <div className={styles.mainLayout}>
      {/* Welcome Section */}
      <WelcomeSection
        titulo={weddingConfig.WELCOME_CONFIG.titulo}
        subtitulo={weddingConfig.WELCOME_CONFIG.subtitulo}
        mensaje={weddingConfig.WELCOME_CONFIG.mensaje}
      />
      {/* Itinerary Section */}
      <ItinerarySection eventos={weddingConfig.ITINERARY.weddingEvents} />
      {/* Gift Section */}
      <GiftSection
        titulo={weddingConfig.GIFTS_CONFIG.titulo}
        mensaje={weddingConfig.GIFTS_CONFIG.mensaje}
        cuentas={weddingConfig.GIFTS_CONFIG.cuentas}
      />

      <footer className={styles.footer}>
        <p>
          {nombreNovia} & {nombreNovio} | 2026 Nos Casamos. Todos los derechos
          reservados. ©
        </p>
      </footer>
    </div>
  );
}
