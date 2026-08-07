import { redirect } from "next/navigation";

/* La radiografía ya no va por libre: vive dentro del diagnóstico (test +
   medición juntos). Este alias sigue funcionando para enlaces viejos. */
export default function Page() {
  redirect("/test");
}
