import React, { useEffect, useMemo, useRef, useState } from "react";
import "./Navbar.css";

const Navbar: React.FC = () => {
  const links = useMemo(
    () => [
      { label: "Home", href: "#home" },
      { label: "About", href: "#about" },
      { label: "Work", href: "#work" },
      { label: "Pages", href: "#pages" },
    ],
    []
  );

  const [activeHref, setActiveHref] = useState<string>("#home");
  const listRef = useRef<HTMLUListElement | null>(null);

  // Position underline under the active link
  const positionUnderline = () => {
    if (!listRef.current) return;
    const items = Array.from(listRef.current.querySelectorAll("li"));
    const activeIndex = Math.max(
      0,
      items.findIndex(
        (li) =>
          (li.querySelector("a") as HTMLAnchorElement)?.getAttribute("href") ===
          activeHref
      )
    );
    const activeEl = items[activeIndex] as HTMLElement | undefined;
    if (!activeEl) return;

    const containerRect = listRef.current.getBoundingClientRect();
    const rect = activeEl.getBoundingClientRect();
    const left = rect.left - containerRect.left;
    const width = rect.width;

    listRef.current.style.setProperty("--underline-left", `${left}px`);
    listRef.current.style.setProperty("--underline-width", `${width}px`);
  };

  useEffect(() => {
    const initial = window.location.hash || "#home";
    setActiveHref(initial);
  }, []);

  useEffect(() => {
    positionUnderline();
    const onResize = () => positionUnderline();
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [activeHref]);

  return (
    <nav className="navbar">
      <div className="logo">NewVoyage Media</div>
      <ul className="nav-links" ref={listRef}>
        {links.map((l) => (
          <li key={l.href} className={activeHref === l.href ? "active" : ""}>
            <a href={l.href} onClick={() => setActiveHref(l.href)}>
              {l.label}
            </a>
          </li>
        ))}
        <span className="nav-underline" aria-hidden="true" />
      </ul>
    </nav>
  );
};

export default Navbar;
