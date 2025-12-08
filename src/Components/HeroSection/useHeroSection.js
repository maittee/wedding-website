import { useState, useEffect } from "react";

// Definición del punto de quiebre (md: 768px en Tailwind)
const DESKTOP_BREAKPOINT = 768;

/**
 * Hook personalizado para manejar la lógica de la Hero Section.
 */
export const useHeroSectionLogic = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  const menuItems = ["Itinerario", "Vestimenta"];

  // Cerrar el menú si se detecta un cambio a escritorio.
  useEffect(() => {
    const handleResize = () => {
      if (menuOpen && window.innerWidth >= DESKTOP_BREAKPOINT) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [menuOpen]); // Depende de menuOpen para verificar si necesita cerrarse

  // Lógica de seguimiento de Scroll
  useEffect(() => {
    const sections = ["itinerario", "vestimenta", "confirmacion"];

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      let foundActive = false;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const offsetTop = element.offsetTop;
          const offsetBottom = offsetTop + element.offsetHeight;

          if (scrollPosition >= offsetTop && scrollPosition < offsetBottom) {
            setActiveSection(section);
            foundActive = true;
            break;
          }
        }
      }

      if (window.scrollY === 0) {
        setActiveSection("");
      } else if (!foundActive && window.scrollY > 0) {
        setActiveSection("");
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToContent = () => {
    document
      .getElementById("bienvenida")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleMenuClick = (item) => {
    setMenuOpen(false);
    document
      .getElementById(item.toLowerCase())
      ?.scrollIntoView({ behavior: "smooth" });
  };

  const handleConfirmacionClick = () => {
    setMenuOpen(false);
    document
      .getElementById("confirmacion")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return {
    menuOpen,
    setMenuOpen,
    activeSection,
    menuItems,
    scrollToContent,
    handleMenuClick,
    handleConfirmacionClick,
  };
};
