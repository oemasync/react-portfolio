import React, { useCallback, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import { smoothScrollTo } from "../utils/smoothScroll";

interface HamburgerMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

const HamburgerMenu: React.FC<HamburgerMenuProps> = ({ isOpen, onClose }) => {
  const { t } = useTranslation();
  const dialogRef = useRef<HTMLDialogElement>(null);

  // Show the native <dialog> as a modal so it gets top-layer placement,
  // focus trapping, and Escape-to-close from the browser itself.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog || dialog.open) {
      return;
    }
    try {
      dialog.showModal();
    } catch {
      // Fallback for environments without showModal (e.g. jsdom)
      dialog.setAttribute("open", "");
    }
  }, [isOpen]);

  const handleNavClick = useCallback(
    (targetId: string) => {
      smoothScrollTo(targetId, {
        duration: 800,
        easing: (t) =>
          t < 0.5 ? 4 * t * t * t : (t - 1) * (2 * t - 2) * (2 * t - 2) + 1,
        offset:
          parseInt(
            getComputedStyle(document.documentElement).getPropertyValue(
              "--header-height",
            ),
          ) || 80,
      });
      onClose();
    },
    [onClose],
  );

  // Close menu on escape key press
  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden"; // Prevent scrolling when menu is open
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const menu = document.querySelector(".mobile-menu");
      if (menu && !menu.contains(event.target as Node)) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen, onClose]);

  const backdropVariants = {
    closed: {
      opacity: 0,
      transition: { duration: 0.2 },
    },
    open: {
      opacity: 1,
      transition: { duration: 0.2 },
    },
  };

  const navItemVariants = {
    closed: {
      opacity: 0,
      x: 20,
      transition: { duration: 0.2 },
    },
    open: (i: number) => ({
      opacity: 1,
      x: 0,
      transition: {
        delay: i * 0.05,
        duration: 0.3,
      },
    }),
  };

  const navItems = [
    { id: "#hero", label: t("header.about") },
    { id: "#projects", label: t("header.projects") },
    { id: "#certifications", label: t("header.certifications") },
    { id: "#contact", label: t("header.contact") },
  ];

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            className="mobile-menu-backdrop"
            variants={backdropVariants}
            initial="closed"
            animate="open"
            exit="closed"
            onClick={onClose}
          />

          {/* Menu - native <dialog> gives modal semantics across devices */}
          <motion.dialog
            ref={dialogRef}
            className="mobile-menu"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.3 }}
            aria-label={t("header.mobileMenu")}
            onCancel={(e) => {
              e.preventDefault();
              onClose();
            }}
            onClick={(e) => {
              // Clicks on the dialog backdrop target the dialog itself
              if (e.target === e.currentTarget) {
                onClose();
              }
            }}
          >
            <div className="mobile-menu-content">
              <nav className="mobile-nav">
                {navItems.map((item, index) => (
                  <motion.button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className="mobile-nav-link"
                    variants={navItemVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    custom={index}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {item.label}
                  </motion.button>
                ))}
              </nav>

              <div className="mobile-menu-footer">
                <p className="mobile-menu-copyright">
                  © {new Date().getFullYear()} {t("header.logo")}
                </p>
              </div>
            </div>
          </motion.dialog>
        </>
      )}
    </AnimatePresence>
  );
};

export default HamburgerMenu;
