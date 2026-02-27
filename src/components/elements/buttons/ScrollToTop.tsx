import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import IconButton from "./IconButton";

const ScrollToTop = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          className="fixed bottom-8 right-8 z-50"
        >
          <IconButton
            iconName="arrow_up"
            className="bg-primary hover:bg-primary/80 text-white shadow-lg rounded-full size-12 flex items-center justify-center p-0! [&>i]:text-2xl"
            onClick={scrollToTop}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ScrollToTop;
