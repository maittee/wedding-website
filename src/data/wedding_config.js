// src/data/weddingConfig.js

export const HERO_CONFIG = {
  fecha: "18 abril 2026",
  backgroundImage:
    "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80",
};

export const WELCOME_CONFIG = {
  // Mensaje de bienvenida
  titulo: "¡Bienvenid@s!",
  subtitulo: "¡Adivina! ¡Nos casamos!",
  mensaje:
    "¡Estamos súper felices! Queremos que seas parte de este momento tan especial. Se viene una fiesta inolvidable, con mucha alegría y amor ♡. Mientras esperamos que llegue el gran día, armamos esta página con todo lo que necesitas saber sobre el evento.",
};

export const ITINERARY = {
  // Eventos del día
  weddingEvents: [
    {
      tipo: "Boda Civil",
      fecha: "17 abril 2026",
      hora: "12:30 PM",
      lugar: "Municipalidad Provincial del Callao",
      // direccion: "Jr. Paz Soldán 252, Callao 07021",
      // mapUrl:
      //   "https://www.google.com/maps/place/Municipalidad+Provincial+del+Callao/@-12.0635079,-77.147223,354m/data=!3m1!1e3!4m12!1m5!3m4!2zMTLCsDAzJzQ4LjciUyA3N8KwMDgnNTAuMiJX!8m2!3d-12.0635278!4d-77.1472778!3m5!1s0x9105cb9e0d061525:0x4be5d00f6ed70e08!8m2!3d-12.063538!4d-77.1472614!16s%2Fg%2F1hdyydhz3?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D",
    },
    {
      tipo: "Ceremonia de Boda",
      fecha: "18 abril 2026",
      hora: "12:00 PM",
      lugar: "Casa de Eventos - Las Begonias",
      direccion: "Las Begonias 280, 15472 Chaclacayo, Lima",
      mapUrl:
        "https://www.google.com/maps/place/Las+Begonias+280,+Chaclacayo+15472,+Per%C3%BA/@-11.9686357,-76.7431681,72m/data=!3m1!1e3!4m6!3m5!1s0x9105e8cfa828d1bb:0x9005e5e6ebab2635!8m2!3d-11.968435!4d-76.7428866!16s%2Fg%2F11h_46b9g3?entry=ttu&g_ep=EgoyMDI1MTExNy4wIKXMDSoASAFQAw%3D%3D",
    },
  ],
};

export const DRESS_CODE_CONFIG = {
  titulo: "Código de vestimenta",
  estiloVestimenta: "Semi-formal/Cocktail",
  mensaje:
    "Lo que más nos llena de alegría es contar con tu presencia en este día tan especial. Y además, si se animan a acompañarnos con los colores de nuestra boda, será un gesto que valoraremos muchísimo:",
  evitarColores: "¡Evitar blanco, nude y rojo!",
  indicacionesMujeres:
    "Vestido corto o midi elegante.\nEnterizo sofisticado.\nTacones, plataformas o sandalias de vestir.",
  indicacionesHombres:
    "Traje o blazer con pantalón de vestir.\nCamisa de vestir (corbata opcional).\nZapatos formales o mocasines elegantes.",
  colores: [
    "#606C38",
    "#8da96dff",
    "#7B5E2A",
    "#BC6C25",
    "#c29569ff",
    "#c66d65ff",
  ],
};

export const COUNTDOWN_CONFIG = {
  weddingDate: "2026-04-18",
  backgroundImage:
    "https://images.unsplash.com/photo-1465495976277-4387d4b0b4c6?w=1920&q=80",
};

export const RSVP_CONFIG = {
  // Mensaje de bienvenida
  titulo: "Confirmación de Asistencia a la Fiesta de Boda",
  mensaje: "Confirma tu asistencia a la fiesta de nuestra boda enviando tus datos por WhatsApp.",
  numeroDestino: "51903308659",
  maxReservationDate: "2026-03-29",
};

export const GIFTS_CONFIG = {
  titulo: "Regalos",
  mensaje: `El mejor regalo es compartir este momento con ustedes. Si desean acompañarnos con un obsequio, 
      pueden hacerlo mediante una transferencia. Muchas gracias ♡`,
  cuentas: [
    {
      nombre: "Lucas Podestá",
      banco: "Cuenta bancaria - BCP",
      numeroCuenta: "19290997796062",
      cci: "00219219099779606235",
      billeteraVirtual: "QR - PLIN",
      celular: "954196628 (YAPE)",
      qrImage: "/qr/qr_lucas.jpeg",
    },
    {
      nombre: "Maitena Escalada",
      banco: "Cuenta bancaria - BBVA",
      numeroCuenta: "0011-0127-0200971036",
      cci: "01112700020097103685",
      billeteraVirtual: "QR - PLIN",
      celular: "930308659 (PLIN)",
      qrImage: "/qr/qr_maitena.jpeg",
    },
  ],
};
