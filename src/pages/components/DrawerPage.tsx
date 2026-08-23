import { useState } from "react";
import { Drawer } from "@/components/Drawer/Drawer";
import { Button } from "@/components/Button/Button";

const DrawerPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [side, setSide] = useState<"left" | "right">("right");

  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Drawer</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-8">
        A panel that slides in from the edge of the screen.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Drawer</h2>
          <div className="flex gap-3">
            <Button onClick={() => { setSide("right"); setIsOpen(true); }}>
              Open Right Drawer
            </Button>
            <Button variant="outline" onClick={() => { setSide("left"); setIsOpen(true); }}>
              Open Left Drawer
            </Button>
          </div>
          <Drawer isOpen={isOpen} onClose={() => setIsOpen(false)} side={side}>
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-[var(--text)]">Drawer Content</h3>
              <p className="text-sm text-[var(--text-secondary)]">
                This is a drawer component. It slides in from the {side} side of the screen.
              </p>
            </div>
          </Drawer>
        </section>
      </div>
    </div>
  );
};

export default DrawerPage;
