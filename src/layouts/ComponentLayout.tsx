import { Outlet, useLocation, useNavigate } from "react-router";
import DocumentationSidebar, { type DocumentationNavSection } from "@/components/docs/DocumentationSidebar";

const ComponentLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const sections: DocumentationNavSection[] = [
    {
      title: "Core",
      items: ["Button", "Card", "Input", "Modal", "Navbar"].map((label) => ({
        label,
        path: `/components/${label.toLowerCase()}`,
      })),
    },
    {
      title: "Feedback",
      items: ["Badge", "Alert", "Toast", "Progress", "Skeleton", "Tooltip"].map((label) => ({
        label,
        path: `/components/${label.toLowerCase()}`,
      })),
    },
    {
      title: "Forms",
      items: ["Select", "Checkbox", "Radio", "Switch"].map((label) => ({
        label,
        path: `/components/${label.toLowerCase()}`,
      })),
    },
    {
      title: "Navigation",
      items: ["Tabs", "Accordion", "Dropdown", "Pagination", "Breadcrumb"].map((label) => ({
        label,
        path: `/components/${label.toLowerCase()}`,
      })),
    },
    {
      title: "Application",
      items: [
        { label: "Avatar", path: "/components/avatar" },
        { label: "Drawer", path: "/components/drawer" },
        { label: "Table", path: "/components/table" },
        { label: "Empty State", path: "/components/empty-state" },
        { label: "Stat Card", path: "/components/stat-card" },
      ],
    },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-[var(--background)]">
      <DocumentationSidebar
        sections={sections}
        activePath={location.pathname}
        onNavigate={(path) => navigate(path)}
        mobileLabel="Component navigation"
      />
      <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-4xl">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default ComponentLayout;
