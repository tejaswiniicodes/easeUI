import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/Accordion/Accordion";

const AccordionPage = () => {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Accordion</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-8">
        A collapsible content area that expands and collapses on click.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Accordion</h2>
          <Accordion>
            <AccordionItem value="item-1">
              <AccordionTrigger value="item-1">What is EaseUI?</AccordionTrigger>
              <AccordionContent value="item-1">
                EaseUI is a modern React component library with beautiful defaults, GSAP-powered motion, and excellent developer experience.
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-2">
              <AccordionTrigger value="item-2">How do I install it?</AccordionTrigger>
              <AccordionContent value="item-2">
                You can install EaseUI using npm or yarn: npm install @easeui/components
              </AccordionContent>
            </AccordionItem>
            <AccordionItem value="item-3">
              <AccordionTrigger value="item-3">Is it free to use?</AccordionTrigger>
              <AccordionContent value="item-3">
                Yes! EaseUI is MIT licensed and free to use in personal and commercial projects.
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </div>
    </div>
  );
};

export default AccordionPage;
