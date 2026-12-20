import type { MouseEvent } from "react";

const LINKS = [
  { href: "#top", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#case", label: "Case study" },
  { href: "#resume", label: "Resume" },
  { href: "#goals", label: "Goals" },
  { href: "#rail", label: "Rail" },
];

function scrollToHash(hash: string) {
  const id = hash.replace("#", "");
  const target = document.getElementById(id);
  if (!target) return;
  const top = target.getBoundingClientRect().top + window.scrollY - 56;
  window.scrollTo({ top: Math.max(top, 0), behavior: "auto" });
}

function settleOnHash(hash: string) {
  let tries = 0;
  const tick = () => {
    scrollToHash(hash);
    tries += 1;
    const id = hash.replace("#", "");
    const target = document.getElementById(id);
    const top = target?.getBoundingClientRect().top ?? 9999;
    if (tries < 12 && Math.abs(top - 56) > 8 && !(id === "top" && window.scrollY < 8)) {
      window.setTimeout(tick, 80);
    }
  };
  window.setTimeout(tick, 40);
}

export function SiteNav() {
  const go = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    window.dispatchEvent(new Event("portfolio:reveal-all"));
    history.pushState(null, "", href);
    settleOnHash(href);
  };

  return (
    <header className="site-nav">
      <div className="site-nav-inner">
        <a href="#top" className="site-nav-mark" onClick={(event) => go(event, "#top")}>
          AM
        </a>
        <nav>
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} onClick={(event) => go(event, link.href)}>
              {link.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
