"use client";
import { useEffect } from "react";

// Mobile menu button, back-to-top button and the active link in the header.
export default function SiteActions() {
  useEffect(() => {
    const onClick = (e) => {
      const action = e.target.closest("[data-action]")?.dataset.action;
      if (action === "menu") document.getElementById("hdr").classList.toggle("open");
      if (action === "totop") window.scrollTo({ top: 0, behavior: "smooth" });
    };
    document.addEventListener("click", onClick);
    if (location.pathname !== "/") {
      document.querySelectorAll(`#hdr a[href="${location.pathname}"]`).forEach((a) => a.setAttribute("aria-current", "page"));
    }
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
