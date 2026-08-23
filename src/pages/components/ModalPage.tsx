import { useState } from "react";
import { Modal } from "@/components/Modal/Modal";
import { Button } from "@/components/Button/Button";
import ComponentPreview from "@/components/docs/ComponentPreview";

const ModalPage = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [size, setSize] = useState<"sm" | "md" | "lg">("md");

  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Modal</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          A dialog overlay that appears on top of the current page.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Modal } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Modal } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Basic Modal */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Modal</h2>
        <ComponentPreview
          title="Default Modal"
          description="A simple modal dialog with title and content"
          code={`<Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title">
  <p className="text-[var(--text-secondary)]">
    This is a modal dialog. You can put any content here.
  </p>
  <div className="mt-4 flex justify-end gap-2">
    <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
    <Button onClick={() => setIsOpen(false)}>Confirm</Button>
  </div>
</Modal>`}
        >
          <div className="flex gap-3">
            <Button onClick={() => { setSize("md"); setIsOpen(true); }}>
              Open Modal
            </Button>
          </div>
        </ComponentPreview>
      </section>

      {/* Sizes */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Sizes</h2>
        <ComponentPreview
          title="Modal Sizes"
          description="Three sizes for different content"
          code={`<Modal isOpen={isOpen} size="sm" onClose={onClose} title="Small">
  Small modal content
</Modal>
<Modal isOpen={isOpen} size="md" onClose={onClose} title="Medium">
  Medium modal content
</Modal>
<Modal isOpen={isOpen} size="lg" onClose={onClose} title="Large">
  Large modal content
</Modal>`}
        >
          <div className="flex gap-3">
            <Button size="sm" onClick={() => { setSize("sm"); setIsOpen(true); }}>Small</Button>
            <Button size="md" onClick={() => { setSize("md"); setIsOpen(true); }}>Medium</Button>
            <Button size="lg" onClick={() => { setSize("lg"); setIsOpen(true); }}>Large</Button>
          </div>
        </ComponentPreview>
      </section>

      {/* Props */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Props</h2>
        <div className="rounded-xl border border-[var(--border)] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[var(--bg-secondary)] border-b border-[var(--border)]">
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Prop</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Type</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Default</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                { prop: "isOpen", type: "boolean", def: "—", desc: "Controls modal visibility" },
                { prop: "onClose", type: "() => void", def: "—", desc: "Called when modal closes" },
                { prop: "title", type: "string", def: "—", desc: "Modal header title" },
                { prop: "size", type: '"sm" | "md" | "lg"', def: '"md"', desc: "Modal size" },
              ].map((row) => (
                <tr key={row.prop} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-[var(--primary)]">{row.prop}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--text-secondary)]">{row.type}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--text-muted)]">{row.def}</td>
                  <td className="py-3 px-4 text-[var(--text-secondary)]">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Modal */}
      <Modal isOpen={isOpen} onClose={() => setIsOpen(false)} title="Modal Title" size={size}>
        <p className="text-[var(--text-secondary)]">
          This is a modal dialog. You can put any content here.
        </p>
        <div className="mt-4 flex justify-end gap-2">
          <Button variant="outline" onClick={() => setIsOpen(false)}>Cancel</Button>
          <Button onClick={() => setIsOpen(false)}>Confirm</Button>
        </div>
      </Modal>
    </div>
  );
};

export default ModalPage;
