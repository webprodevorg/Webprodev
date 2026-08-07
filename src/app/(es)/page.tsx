// v3.22 — La home española monta la misma composición que los demás idiomas
// (src/components/HomePage.tsx). Sus metadatos viven en (es)/layout.tsx.
import HomePage from "@/components/HomePage";

export default function Page() {
  return <HomePage lang="es" />;
}
