"use client";

import { useEffect } from "react";

const SCRIPTS = [
  "/js/jquery/jquery-2.2.4.min.js",
  "/js/bootstrap/popper.min.js",
  "/js/bootstrap/bootstrap.min.js",
  "/js/plugins/plugins.js",
  "/js/scripts.js",
];

function loadScript(src: string) {
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.onload = () => resolve();
    script.onerror = () => reject(new Error(`Failed to load ${src}`));
    document.body.appendChild(script);
  });
}

let assetsPromise: Promise<void> | null = null;

export default function LegacyScripts() {
  useEffect(() => {
    if (assetsPromise) return;

    assetsPromise = SCRIPTS.reduce(
      (chain, src) => chain.then(() => loadScript(src)),
      Promise.resolve(),
    ).catch((error) => {
      console.error(error);
    });
  }, []);

  return null;
}
