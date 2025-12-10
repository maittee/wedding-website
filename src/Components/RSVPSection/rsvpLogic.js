export const handleConfirmar =
  ({ nombre, apellido, numeroDestino, setIsSubmitting, setIsSubmitted }) =>
  (e) => {
    e.preventDefault();

    if (!nombre.trim() || !apellido.trim()) {
      alert("Por favor, ingresa tu Nombre y Apellido.");
      return;
    }

    // Inicia el estado de carga
    setIsSubmitting(true);

    // Construir el mensaje personalizado
    const nombreCompleto = `${nombre.trim()} ${apellido.trim()}`;
    const mensajeBase = `¡Hola! Confirmo mi asistencia a la boda. Soy ${nombreCompleto}. ¡Estoy muy emocionado/a por ser parte!`;
    const mensajeCodificado = encodeURIComponent(mensajeBase);

    // Construir la URL de WhatsApp
    const urlWhatsApp = `https://wa.me/${numeroDestino}?text=${mensajeCodificado}`;

    // Redirigir al usuario y simular éxito
    setTimeout(() => {
      // Abre la nueva pestaña o ventana de WhatsApp
      window.open(urlWhatsApp, "_blank");

      // Actualiza el estado para mostrar el mensaje de éxito
      setIsSubmitting(false);
      setIsSubmitted(true);
    }, 1000);
  };
