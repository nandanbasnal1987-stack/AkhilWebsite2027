"use client";
import { useEffect } from "react";

// Runs a page's original scripts in order, once React has taken over the markup.
export default function PageScripts({ files }) {
  useEffect(() => {
    files.forEach((src, i) => {
      if (document.querySelector(`script[data-page-script="${src}"]`)) return;
      const s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.dataset.pageScript = src;
      // Scripts that wait for "load" would otherwise miss it.
      if (i === files.length - 1) s.onload = () => {
        if (document.readyState === "complete") window.dispatchEvent(new Event("load"));
      };
      document.body.appendChild(s);
    });
  }, [files]);
  return null;
}
