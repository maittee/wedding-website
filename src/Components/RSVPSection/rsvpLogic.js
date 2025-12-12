export const handleConfirmar =
  ({
    nombre,
    apellido,
    numeroDestino,
    respuesta,
    setIsSubmitting,
    setIsSubmitted,
  }) =>
  (e) => {
    e.preventDefault();

    if (!nombre.trim() || !apellido.trim()) {
      alert("Por favor, ingresa tu Nombre y Apellido.");
      return;
    }

    if (!respuesta.trim()) {
      alert("Por favor, seleccione una opción valida.");
      return;
    }

    if (respuesta !== "si" && respuesta !== "no") {
      alert("¡Respuesta inválida!");
      return;
    }

    // Inicia el estado de carga
    setIsSubmitting(true);

    var nombreCompleto = `${nombre.trim()} ${apellido.trim()}`;
    var mensajeBase = "";

    // Construir el mensaje personalizado
    if (respuesta === "si") {
      mensajeBase = `¡Hola! Soy ${nombreCompleto}. Confirmo mi asistencia a la boda. ¡Estoy muy emocionado/a por ser parte!`;
    } else if (respuesta === "no") {
      mensajeBase = `¡Hola! Soy ${nombreCompleto}. Lamentablemente no podré asistir a la boda.`;
    } else {
      alert("¡Respuesta invalida!");
    }

    var mensajeCodificado = encodeURIComponent(mensajeBase);

    // Construir la URL de WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroDestino}?text=${mensajeCodificado}`;

    // Detectar si es un smartphone
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);

    setTimeout(() => {
      if (isMobile) {
        // abre la app
        window.location.href = urlWhatsApp;
      } else {
        // abre WhatsApp Web en una nueva pestaña
        window.open(urlWhatsApp, "_blank");
      }

      // Actualiza el estado para mostrar el mensaje de éxito
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };
