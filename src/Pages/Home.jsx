import React from "react";
import WelcomeSection from "../Components/WelcomeSection/WelcomeSection.jsx";
import ItinerarySection from "../Components/ItinerarySection/ItinerarySection.jsx";
import styles from "./Home.module.css";

export default function Home() {
  // Información de los novios
  const nombreNovia = "Maite";
  const nombreNovio = "Lucas";

  // Fecha de la boda
  const fechaCivil = "2026-04-17";
  const fechaCivilTexto = "17 abril 2026";

  const fechaFiesta = "2026-04-18";
  const fechaFiestaTexto = "18 abril 2026";

  // Eventos del día
  const weddingEvents = [
    {
      tipo: "Civil",
      fecha: fechaCivilTexto,
      hora: "10:00",
      lugar: "Municipalidad Provincial del Callao",
      direccion: "Jr. Paz Soldán 252, Callao 07021",
      mapUrl:
        "https://www.google.com/maps/place/Municipalidad+Provincial+del+Callao/@-12.0635079,-77.147223,354m/data=!3m1!1e3!4m12!1m5!3m4!2zMTLCsDAzJzQ4LjciUyA3N8KwMDgnNTAuMiJX!8m2!3d-12.0635278!4d-77.1472778!3m5!1s0x9105cb9e0d061525:0x4be5d00f6ed70e08!8m2!3d-12.063538!4d-77.1472614!16s%2Fg%2F1hdyydhz3?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      tipo: "Fiesta",
      fecha: fechaFiestaTexto,
      hora: "12:00",
      lugar: "Salon de Eventos",
      direccion: "Las Begonias 280, 15472 Chaclacayo, Lima",
      mapUrl:
        "https://www.google.com/maps/place/Las+Begonias+280,+Chaclacayo+15472,+Per%C3%BA/@-11.9686357,-76.7431681,72m/data=!3m1!1e3!4m6!3m5!1s0x9105e8cfa828d1bb:0x9005e5e6ebab2635!8m2!3d-11.968435!4d-76.7428866!16s%2Fg%2F11h_46b9g3?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D",
    },
  ];

  // Mensaje de bienvenida
  const tituloBienvenida = "¡Bienvenid@s!";
  const subtituloBienvenida = "¡Adivina! ¡Nos casamos!";
  const mensajeBienvenida = `¡Estamos súper felices! Queremos que seas parte de este momento tan especial. Se viene una fiesta inolvidable, con mucha alegría y amor ♡
Mientras esperamos que llegue el gran día, armamos esta página con todo lo que necesitas saber sobre el evento.`;

  return (
    <div className={styles.mainLayout}>
      {/* Welcome Section */}
      <WelcomeSection
        titulo={tituloBienvenida}
        subtitulo={subtituloBienvenida}
        mensaje={mensajeBienvenida}
      />
      {/* Itinerary Section */}
      <ItinerarySection eventos={weddingEvents} />

      <footer className={styles.footer}>
        <p>
          {nombreNovia} & {nombreNovio} | 2026 Nos Casamos. Todos los derechos
          reservados. ©
        </p>
      </footer>
    </div>
  );
}
