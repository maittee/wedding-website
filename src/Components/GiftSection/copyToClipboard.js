import { useState } from "react";
import { toast } from "sonner";

const fallbackCopy = (text, value, index, setCopiedIndex) => {
  const ta = document.createElement("textarea");
  ta.value = text;
  // Ocultar el textarea y evitar que afecte el scroll
  ta.style.position = "fixed";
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
      toast.error("No se pudo copiar (Fallback error)");
    }
  } catch (err) {
    toast.error("No se pudo copiar (Fallback exception)");
    console.error("Error al intentar copiar con fallback:", err);
  } finally {
    document.body.removeChild(ta);
  }
};

/**
 * Hook personalizado para manejar la lógica de copiado al portapapeles.
 * @returns {Array} [copiedIndex, copyToClipboardHandler]
 */
export const useCopyToClipboardLogic = () => {
  const [copiedIndex, setCopiedIndex] = useState(null);

  const copyToClipboardHandler = async (text, value, index) => {
    // Limpiar el texto (eliminar espacios en blanco) antes de copiar
    const cleanedText = text.replace(/\s/g, "");

    // Intentar usar la API moderna (navigator.clipboard)
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(cleanedText);
        setCopiedIndex(index);
        toast.success(`${value} copiado`);
        setTimeout(() => setCopiedIndex(null), 2000);
        return;
      } catch (err) {
        console.warn("Fallo la API de clipboard, usando fallback...", err);
        // Si falla, caemos al fallback
      }
    }

    // Usar el método de fallback (execCommand)
    fallbackCopy(cleanedText, value, index, setCopiedIndex);
  };

  return [copiedIndex, copyToClipboardHandler];
};
