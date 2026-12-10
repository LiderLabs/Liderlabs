import { useEffect } from "react";
import { useLocation } from "react-router";

function ScrollToHash() {
  const { pathname, hash, key } = useLocation();

  useEffect(() => {
    let timeoutId = 0;
    const frame = requestAnimationFrame(() => {
      if (hash) {
        const id = decodeURIComponent(hash.slice(1));
        const scrollToEl = () => {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({
              behavior: "smooth",
              block: "start",
            });
            return true;
          }
          return false;
        };

        if (!scrollToEl()) {
          timeoutId = window.setTimeout(scrollToEl, 80);
        }
        return;
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "auto",
      });
    });

    return () => {
      cancelAnimationFrame(frame);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [pathname, hash, key]);

  return null;
}

export default ScrollToHash;