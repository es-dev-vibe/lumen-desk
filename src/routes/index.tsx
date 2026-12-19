import { createFileRoute } from "@tanstack/react-router";
import { LumenDesk } from "@/components/desk/lumen-desk";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return <LumenDesk />;
}
