import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, Menu, X } from "lucide-react";
import { useHeroSectionLogic } from "./useHeroSection";
import styles from "./HeroSection.module.css";

export default function HeroSection({
  fecha = "18 abril 2026",
  nombre1 = "Maite",
  nombre2 = "Lucas",
  backgroundImage = "https://images.unsplash.com/photo-1519741497674-611481863552?w=1920&q=80",
}) {
  const {
    menuOpen,
    setMenuOpen,
    activeSection,
    menuItems,
    scrollToContent,
    handleMenuClick,
    handleConfirmacionClick,
  } = useHeroSectionLogic();

  const isConfirmationActive = activeSection === "confirmacion";

  return (
    <section className={styles.heroSection}>
      {/* Background Image */}
      <div
        className={styles.backgroundImage}
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className={styles.backgroundOverlay} />
      </div>

      {/* Navigation */}
      <nav className={menuOpen ? `${styles.navBar} ${styles.navBarActive}` : styles.navBar}>
        <div className={styles.navContentWrapper}>
          {/* Desktop menu */}
          <div className={styles.desktopMenu}>
            {menuItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => handleMenuClick(item)}
                className={`${styles.menuItem} ${
                  activeSection === item.toLowerCase()
                    ? styles.menuItemActive
                    : styles.menuItemInactive
                }`}
              >
                {item}
              </a>
            ))}
            <button
              onClick={handleConfirmacionClick}
              className={`${styles.confirmButton} ${
                isConfirmationActive ? styles.confirmButtonActive : ""
              }`}
            >
              Confirmación
            </button>
          </div>

          {/* Mobile hamburger button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className={styles.mobileMenuButton}
            aria-label="Menú"
          >
            {menuOpen ? (
              <X className={styles.iconSize} />
            ) : (
              <Menu className={styles.iconSize} />
            )}
          </button>
        </div>

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div 
              className={styles.mobileMenuOverlay}
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <motion.div 
                className={styles.mobileMenuItemsContainer}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.1 }}
              >
                {menuItems.map((item, index) => (
                  <motion.button
                    key={item}
                    onClick={() => handleMenuClick(item)}
                    className={`${styles.mobileMenuItem} ${
                      activeSection === item.toLowerCase()
                        ? styles.mobileMenuItemActive
                        : styles.mobileMenuItemInactive
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 + index * 0.05 }}
                  >
                    {item}
                  </motion.button>
                ))}
                {/* El botón de confirmación móvil usa una nueva clase */}
                <motion.button
                  onClick={handleConfirmacionClick}
                  className={styles.mobileConfirmButtonFull}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.3 }}
                >
                  Confirmación
                </motion.button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Content */}
      <div className={styles.heroContent}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >
          {/* Date */}
          <div className={styles.dateContainer}>
            <span className={styles.dateDivider} />
            <span className={styles.dateText}>{fecha}</span>
            <span className={styles.dateDivider} />
          </div>

          {/* Subtitle */}
          <p className={styles.heroSubtitle}>¡Nos vamos a casar!</p>

          {/* Names */}
          <h1
            className={styles.heroNames}
            style={{ fontFamily: "'Pinyon Script', cursive" }}
          >
            {nombre1} <span className={styles.namesDivider}>&</span> {nombre2}
          </h1>
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          onClick={scrollToContent}
          className={styles.scrollIndicator}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1, y: [0, 10, 0] }}
          transition={{
            opacity: { delay: 1.5 },
            y: { repeat: Infinity, duration: 1.5 },
          }}
          aria-label="Desplazarse hacia abajo"
        >
          <ChevronDown className={styles.iconSizeLarge} />
        </motion.button>
      </div>
    </section>
  );
}
