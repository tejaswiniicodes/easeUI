import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/Tabs/Tabs";
import ComponentPreview from "@/components/docs/ComponentPreview";

const TabsPage = () => {
  return (
    <div className="max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Tabs</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          A tabbed interface for organizing content into sections.
        </p>
      </div>

      {/* Installation */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Installation</h2>
        <ComponentPreview code={`import { Tabs, TabsList, TabsTrigger, TabsContent } from "@easeui/components";`}>
          <code className="text-sm font-mono text-[var(--text-secondary)]">
            {"import { Tabs, TabsList, TabsTrigger, TabsContent } from \"@easeui/components\";"}
          </code>
        </ComponentPreview>
      </section>

      {/* Basic Tabs */}
      <section>
        <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Tabs</h2>
        <ComponentPreview
          title="Default Tabs"
          description="A simple tabbed interface"
          code={`<Tabs defaultValue="tab1">
  <TabsList>
    <TabsTrigger value="tab1">Tab 1</TabsTrigger>
    <TabsTrigger value="tab2">Tab 2</TabsTrigger>
    <TabsTrigger value="tab3">Tab 3</TabsTrigger>
  </TabsList>
  <TabsContent value="tab1">Content for Tab 1</TabsContent>
  <TabsContent value="tab2">Content for Tab 2</TabsContent>
  <TabsContent value="tab3">Content for Tab 3</TabsContent>
</Tabs>`}
        >
          <div className="max-w-md">
            <Tabs defaultValue="tab1">
              <TabsList>
                <TabsTrigger value="tab1">Tab 1</TabsTrigger>
                <TabsTrigger value="tab2">Tab 2</TabsTrigger>
                <TabsTrigger value="tab3">Tab 3</TabsTrigger>
              </TabsList>
              <TabsContent value="tab1">
                <p className="text-[var(--text-secondary)]">Content for Tab 1</p>
              </TabsContent>
              <TabsContent value="tab2">
                <p className="text-[var(--text-secondary)]">Content for Tab 2</p>
              </TabsContent>
              <TabsContent value="tab3">
                <p className="text-[var(--text-secondary)]">Content for Tab 3</p>
              </TabsContent>
            </Tabs>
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
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Component</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Prop</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Type</th>
                <th className="text-left py-3 px-4 font-medium text-[var(--text-muted)]">Description</th>
              </tr>
            </thead>
            <tbody>
              {[
                { comp: "Tabs", prop: "defaultValue", type: "string", desc: "Initial active tab" },
                { comp: "TabsTrigger", prop: "value", type: "string", desc: "Tab identifier" },
                { comp: "TabsContent", prop: "value", type: "string", desc: "Tab identifier" },
              ].map((row) => (
                <tr key={row.prop} className="border-b border-[var(--border)] last:border-0 hover:bg-[var(--bg-secondary)] transition-colors">
                  <td className="py-3 px-4 font-mono text-xs text-[var(--primary)]">{row.comp}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--text-secondary)]">{row.prop}</td>
                  <td className="py-3 px-4 font-mono text-xs text-[var(--text-muted)]">{row.type}</td>
                  <td className="py-3 px-4 text-[var(--text-secondary)]">{row.desc}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default TabsPage;
