import { useState, useEffect, useMemo } from "react";

// Constantes para la hora del evento en Perú
const EVENTO_HORA = 12; // 12 PM
const EVENTO_MINUTO = 0; // 00 minutos
const OFFSET_PERU_HOURS = 5; // Perú es UTC-5

/**
 * Función que construye la fecha objetivo (12:00 PM hora de Perú)
 * como un objeto Date en el tiempo universal (UTC).
 * @param {string} dateString - La fecha de la boda en formato 'YYYY-MM-DD'.
 * @returns {Date} El objeto Date que representa el momento exacto del evento en UTC.
 */
const getTargetDateUTC = (dateString) => {
  const parts = dateString.split("-");
  const year = parseInt(parts[0], 10);
  const monthIndex = parseInt(parts[1], 10) - 1; // 0-indexado
  const day = parseInt(parts[2], 10);

  // Calcular la hora en UTC.
  const utcHour = EVENTO_HORA + OFFSET_PERU_HOURS;

  // Crear el objeto Date usando métodos UTC.
  const targetDate = new Date();
  targetDate.setUTCFullYear(year, monthIndex, day);
  targetDate.setUTCHours(utcHour, EVENTO_MINUTO, 0, 0);

  return targetDate;
};

// Función principal para calcular el tiempo restante
const calculateTimeLeft = (targetDateString) => {
  // Obtener el tiempo de la fecha objetivo (12 PM hora de Perú) en milisegundos UTC.
  const targetTime = getTargetDateUTC(targetDateString).getTime();

  // Obtener el tiempo actual en milisegundos
  const now = new Date().getTime();

  // Calcular la diferencia
  const difference = targetTime - now;

  if (difference > 0) {
    return {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }

  return { days: 0, hours: 0, minutes: 0, seconds: 0 };
};

// Hook personalizado para la lógica del contador
export const useCountdownLogic = (weddingDate) => {
  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft(weddingDate));

  useEffect(() => {
    // Inicializa y actualiza el contador cada segundo
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingDate));
    }, 1000);

    // Limpieza
    return () => clearInterval(timer);
  }, [weddingDate]);

  // Mapeo de unidades de tiempo
  const timeUnits = useMemo(
    () => [
      { value: timeLeft.days, label: "Días" },
      { value: timeLeft.hours, label: "Horas" },
      { value: timeLeft.minutes, label: "Minutos" },
      { value: timeLeft.seconds, label: "Segundos" },
    ],
    [timeLeft]
  );

  // Función auxiliar para formatear la fecha
  const formatDate = (dateString) => {
    const parts = dateString.split("-");
    const year = parseInt(parts[0], 10);
    const monthIndex = parseInt(parts[1], 10) - 1;
    const day = parseInt(parts[2], 10);

    const date = new Date(year, monthIndex, day);

    return date.toLocaleDateString("es-PE", {
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  };

  return { timeLeft, timeUnits, formatDate };
};
