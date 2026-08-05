"use client";

import { AnimatePresence, motion } from "framer-motion";
import { usePathname, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useRef, useState } from "react";
import { BrandLogo } from "@/components/ui/BrandLogo";
import { LUXURY_EASE } from "@/components/animations/motion-variants";

function isInternalNavigation(anchor: HTMLAnchorElement) {
  if (anchor.target === "_blank" || anchor.hasAttribute("download")) return false;
  if (anchor.hasAttribute("data-no-loader")) return false;

  const href = anchor.getAttribute("href");
  if (!href) return false;
  if (
    href.startsWith("#") ||
    href.startsWith("mailto:") ||
    href.startsWith("tel:") ||
    href.startsWith("https://wa.me")
  ) {
    return false;
  }

  try {
    const url = new URL(href, window.location.href);
    if (url.origin !== window.location.origin) return false;

    const samePath =
      url.pathname === window.location.pathname &&
      url.search === window.location.search;
    if (samePath) return false;

    return true;
  } catch {
    return false;
  }
}

function PageLoaderInner() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [visible, setVisible] = useState(true);
  const [initialDone, setInitialDone] = useState(false);
  const pendingRef = useRef(false);
  const shownAtRef = useRef(Date.now());
  const routeKey = `${pathname}?${searchParams.toString()}`;
  const routeKeyRef = useRef(routeKey);

  const showLoader = () => {
    pendingRef.current = true;
    shownAtRef.current = Date.now();
    setVisible(true);
  };

  const hideLoader = (minMs = 500) => {
    const elapsed = Date.now() - shownAtRef.current;
    const wait = Math.max(0, minMs - elapsed);
    window.setTimeout(() => {
      pendingRef.current = false;
      setVisible(false);
    }, wait);
  };

  // First visit — same cinematic intro
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const delay = reduceMotion ? 200 : 1600;
    const timer = window.setTimeout(() => {
      setVisible(false);
      setInitialDone(true);
      pendingRef.current = false;
    }, delay);
    return () => window.clearTimeout(timer);
  }, []);

  // Internal link clicks → show loader immediately
  useEffect(() => {
    if (!initialDone) return;

    const onClick = (event: MouseEvent) => {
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

      const anchor = (event.target as HTMLElement | null)?.closest("a");
      if (!anchor || !isInternalNavigation(anchor)) return;

      showLoader();
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [initialDone]);

  // Browser back / forward
  useEffect(() => {
    if (!initialDone) return;

    const onPopState = () => showLoader();
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [initialDone]);

  // Route finished loading → hide loader
  useEffect(() => {
    if (!initialDone) {
      routeKeyRef.current = routeKey;
      return;
    }

    if (routeKeyRef.current === routeKey) return;
    routeKeyRef.current = routeKey;

    if (pendingRef.current || visible) {
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      hideLoader(reduceMotion ? 120 : 550);
    }
  }, [routeKey, initialDone, visible]);

  // Safety: never leave loader stuck
  useEffect(() => {
    if (!visible || !initialDone) return;
    const safety = window.setTimeout(() => {
      pendingRef.current = false;
      setVisible(false);
    }, 8000);
    return () => window.clearTimeout(safety);
  }, [visible, initialDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-center justify-center bg-background"
          initial={{ opacity: initialDone ? 0 : 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: LUXURY_EASE }}
          aria-hidden={!visible}
          aria-busy="true"
          aria-label="Loading"
          role="status"
        >
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.55, ease: LUXURY_EASE }}
            className="px-6"
          >
            <BrandLogo size="loader" />
            <motion.div
              className="mx-auto mt-8 h-px w-16 origin-left bg-champagne"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.1, ease: LUXURY_EASE, repeat: Infinity, repeatType: "reverse" }}
            />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function PageLoader() {
  return (
    <Suspense fallback={null}>
      <PageLoaderInner />
    </Suspense>
  );
}
