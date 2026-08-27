/**
 * The canvas export wrote `font-family: Archivo, sans-serif` inline in dozens
 * of places. next/font hashes the real family name, so the literal is replaced
 * by the CSS variable declared in app/layout.tsx.
 */
export const ARCHIVO = "var(--font-archivo), sans-serif";
