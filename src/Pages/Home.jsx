import React from "react";
import WelcomeSection from "../Components/WelcomeSection/WelcomeSection.jsx";
import ItinerarySection from "../Components/ItinerarySection/ItinerarySection.jsx";
import GiftSection from "../Components/GiftSection/GiftSection.jsx";
import DressCodeSection from "../Components/DressCodeSection/DressCodeSection.jsx";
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

      {/* Dress Code Section */}
      <DressCodeSection
        titulo={weddingConfig.DRESS_CODE_CONFIG.titulo}
        estiloVestimenta={weddingConfig.DRESS_CODE_CONFIG.estiloVestimenta}
        mensaje={weddingConfig.DRESS_CODE_CONFIG.mensaje}
        evitarColores={weddingConfig.DRESS_CODE_CONFIG.evitarColores}
        indicacionesMujeres={
          weddingConfig.DRESS_CODE_CONFIG.indicacionesMujeres
        }
        indicacionesHombres={
          weddingConfig.DRESS_CODE_CONFIG.indicacionesHombres
        }
        colores={weddingConfig.DRESS_CODE_CONFIG.colores}
      />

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
