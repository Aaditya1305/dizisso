import { lazy, Suspense } from "react";
import { Modal } from "./Modal";

const AboutContent = lazy(() =>
  import("./About").then((mod) => ({ default: mod.About })),
);
const RulesContent = lazy(() =>
  import("./Rules").then((mod) => ({ default: mod.Rules })),
);

export function About({ onClose }: { onClose: () => void }) {
  return (
    <Suspense
      fallback={
        <Modal title="Sobre o Dizisso" onClose={onClose}>
          <p role="status">Carregando…</p>
        </Modal>
      }
    >
      <AboutContent onClose={onClose} />
    </Suspense>
  );
}

export function Rules({ onClose }: { onClose: () => void }) {
  return (
    <Suspense fallback={<p role="status">Carregando o manual…</p>}>
      <RulesContent onClose={onClose} />
    </Suspense>
  );
}
