import { Outlet, useLocation, useNavigate } from "react-router";
import DocumentationSidebar, { type DocumentationNavSection } from "@/components/docs/DocumentationSidebar";

const AnimationsLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const sections: DocumentationNavSection[] = [
    {
      title: "Entrance",
      items: ["FadeIn", "SlideIn", "ScaleIn", "Reveal"].map((label) => ({ label, path: `/animations#${label.toLowerCase()}` })),
    },
    {
      title: "Composition",
      items: [{ label: "Stagger", path: "/animations#stagger" }],
    },
    {
      title: "Interactive",
      items: ["Magnetic", "Tilt", "HoverCard"].map((label) => ({ label, path: `/animations#${label.toLowerCase()}` })),
    },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-[var(--background)]">
      <DocumentationSidebar
        sections={sections}
        activePath={`/animations${location.hash || "#fadein"}`}
        onNavigate={(path) => navigate(path)}
        mobileLabel="Motion navigation"
      />
      <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-4xl"><Outlet /></div>
      </div>
    </div>
  );
};

export default AnimationsLayout;
