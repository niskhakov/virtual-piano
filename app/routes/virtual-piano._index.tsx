import type { Route } from "./+types/virtual-piano._index";
import Keyboard from "lib/components/keyboard/keyboard";

export function meta({}: Route.MetaArgs) {
  return [];
}

export default function Home() {
  return (
    <main className="container mx-auto p-4">
      <Keyboard />
    </main>
  );
}
