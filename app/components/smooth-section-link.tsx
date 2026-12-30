"use client";

import Link from "next/link";
import type { MouseEvent, ReactNode } from "react";

let cancelActiveScroll: (() => void) | undefined;

interface SmoothSectionLinkProps {
  href: string;
  className?: string;
  "aria-label"?: string;
  children: ReactNode;
}

export function SmoothSectionLink({
  href,
  className,
  "aria-label": ariaLabel,
  children,
}: SmoothSectionLinkProps) {
  function handleClick(event: MouseEvent<HTMLAnchorElement>) {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }

    const destination = new URL(event.currentTarget.href);
    if (destination.pathname !== window.location.pathname) return;

    const targetId = decodeURIComponent(destination.hash.slice(1));
    const target = destination.origin === window.location.origin
      ? document.getElementById(targetId)
      : null;

    if (!target || !destination.hash) return;

    const root = document.documentElement;
    const scrollPadding = parseFloat(getComputedStyle(root).scrollPaddingTop) || 0;
    const scrollMargin = parseFloat(getComputedStyle(target).scrollMarginTop) || 0;
    const targetTop = target.id === "top"
      ? 0
      : target.getBoundingClientRect().top + window.scrollY - scrollPadding - scrollMargin;
    const maxScroll = root.scrollHeight - window.innerHeight;
    const end = Math.max(0, Math.min(targetTop, maxScroll));
    const start = window.scrollY;
    const distance = end - start;

    if (Math.abs(distance) < 1) return;

    event.preventDefault();
    cancelActiveScroll?.();

    if (window.location.hash !== destination.hash) {
      window.history.pushState(window.history.state, "", destination.hash);
    }

    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";
    const duration = Math.min(1700, Math.max(800, Math.abs(distance) * 0.85));
    let frame = 0;

    const finish = () => {
      cancelAnimationFrame(frame);
      root.style.scrollBehavior = previousScrollBehavior;
      window.removeEventListener("wheel", cancel);
      window.removeEventListener("touchstart", cancel);
      window.removeEventListener("keydown", cancel);
      if (cancelActiveScroll === cancel) cancelActiveScroll = undefined;
    };

    const cancel = () => finish();
    cancelActiveScroll = cancel;
    window.addEventListener("wheel", cancel, { passive: true });
    window.addEventListener("touchstart", cancel, { passive: true });
    window.addEventListener("keydown", cancel);

    const startedAt = performance.now();
    const animate = (now: number) => {
      const progress = Math.min((now - startedAt) / duration, 1);
      const eased = progress < 0.5
        ? 4 * progress ** 3
        : 1 - ((-2 * progress + 2) ** 3) / 2;

      window.scrollTo(0, start + distance * eased);

      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      } else {
        finish();
      }
    };

    frame = requestAnimationFrame(animate);
  }

  return (
    <Link aria-label={ariaLabel} className={className} href={href} onClick={handleClick}>
      {children}
    </Link>
  );
}
