import { Outlet, useLocation, useNavigate } from "react-router";
import DocumentationSidebar, { type DocumentationNavSection } from "@/components/docs/DocumentationSidebar";

const FormLayout = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const sections: DocumentationNavSection[] = [{
    title: "Form examples",
    items: [
      { label: "Basic form", path: "/forms/basic" },
      { label: "Login form", path: "/forms/login" },
      { label: "Registration", path: "/forms/registration" },
      { label: "Contact form", path: "/forms/contact" },
      { label: "Settings", path: "/forms/settings" },
      { label: "Multi-step form", path: "/forms/multi-step" },
    ],
  }];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] bg-[var(--background)]">
      <DocumentationSidebar
        sections={sections}
        activePath={location.pathname === "/forms" ? "/forms/basic" : location.pathname}
        onNavigate={(path) => navigate(path)}
        mobileLabel="Form navigation"
      />
      <div className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-10 lg:py-10">
        <div className="mx-auto max-w-4xl"><Outlet /></div>
      </div>
    </div>
  );
};

export default FormLayout;
