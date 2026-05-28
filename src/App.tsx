import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { OSProvider } from "@/hooks/useOS";
import { Backdrop } from "@/background/Backdrop";
import { BootSequence } from "@/sections/BootSequence";
import { MantraTransition } from "@/sections/MantraTransition";
import { Dashboard } from "@/layouts/Dashboard";

type Phase = "boot" | "mantra" | "dashboard";

export default function App() {
  const [phase, setPhase] = useState<Phase>("boot");

  return (
    <OSProvider>
      <Backdrop />
      <AnimatePresence mode="wait">
        {phase === "boot" && (
          <BootSequence key="boot" onEnter={() => setPhase("mantra")} />
        )}
        {phase === "mantra" && (
          <MantraTransition
            key="mantra"
            onDone={() => setPhase("dashboard")}
          />
        )}
        {phase === "dashboard" && <Dashboard key="dash" />}
      </AnimatePresence>
    </OSProvider>
  );
}
