import React from "react";
import * as weddingConfig from "../data/wedding_config.js";
import styles from "./Home.module.css";
import WelcomeSection from "../Components/WelcomeSection/WelcomeSection.jsx";
import ItinerarySection from "../Components/ItinerarySection/ItinerarySection.jsx";
import GiftSection from "../Components/GiftSection/GiftSection.jsx";
import DressCodeSection from "../Components/DressCodeSection/DressCodeSection.jsx";
import CountdownSection from "../Components/CountdownSection/CountdownSection.jsx";
import HeroSection from "../Components/HeroSection/HeroSection.jsx";
import RsvpSection from "../Components/RSVPSection/RsvpSection.jsx";

export default function Home() {
  // Información de los novios
  const nombreNovia = "Maite";
  const nombreNovio = "Lucas";

  return (
    <div className={styles.mainLayout}>
      {/* Hero Section */}
      <HeroSection
        fecha={weddingConfig.HERO_CONFIG.fecha}
        nombre1={nombreNovia}
        nombre2={nombreNovio}
        backgroundImage={weddingConfig.HERO_CONFIG.backgroundImage}
      />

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

      {/* Countdown Section */}
      <CountdownSection
        weddingDate={weddingConfig.COUNTDOWN_CONFIG.weddingDate}
        backgroundImage={weddingConfig.COUNTDOWN_CONFIG.backgroundImage}
      />

      {/* RSVP Section */}
      <RsvpSection
        titulo={weddingConfig.RSVP_CONFIG.titulo}
        numeroDestino={weddingConfig.RSVP_CONFIG.numeroDestino}
        maxReservationDate={weddingConfig.RSVP_CONFIG.maxReservationDate}
      />

      {/* Gift Section */}
      <GiftSection
        titulo={weddingConfig.GIFTS_CONFIG.titulo}
        mensaje={weddingConfig.GIFTS_CONFIG.mensaje}
        cuentas={weddingConfig.GIFTS_CONFIG.cuentas}
      />

      <footer className={styles.footer}>
        <p>
          {nombreNovia} & {nombreNovio} | 2026. Todos los derechos reservados ©
        </p>
      </footer>
    </div>
  );
}
