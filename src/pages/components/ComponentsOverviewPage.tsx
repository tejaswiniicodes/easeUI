import { useNavigate } from "react-router";
import {
  MousePointerClick,
  CreditCard,
  Type,
  PanelTop,
  LayoutGrid,
  Badge,
  AlertCircle,
  Bell,
  BarChart,
  Loader,
  MousePointer2,
  CheckSquare,
  Circle,
  ToggleLeft,
  ChevronRight,
  ChevronLeft,
  Layers,
  PanelLeft,
  Table,
  Inbox,
  BarChart3,
  User,
} from "lucide-react";

const sections = [
  {
    title: "Core",
    description: "Essential building blocks for any interface",
    components: [
      { name: "Button", icon: <MousePointerClick size={20} />, description: "Interactive button with GSAP animations" },
      { name: "Card", icon: <CreditCard size={20} />, description: "Flexible container for content" },
      { name: "Input", icon: <Type size={20} />, description: "Text input with labels and validation" },
      { name: "Modal", icon: <PanelTop size={20} />, description: "Dialog overlay for focused tasks" },
      { name: "Navbar", icon: <LayoutGrid size={20} />, description: "Navigation bar component" },
    ],
  },
  {
    title: "Feedback",
    description: "Components for user notifications and status",
    components: [
      { name: "Badge", icon: <Badge size={20} />, description: "Small status indicator" },
      { name: "Alert", icon: <AlertCircle size={20} />, description: "Important message callout" },
      { name: "Toast", icon: <Bell size={20} />, description: "Temporary notification" },
      { name: "Progress", icon: <BarChart size={20} />, description: "Task completion indicator" },
      { name: "Skeleton", icon: <Loader size={20} />, description: "Loading placeholder" },
      { name: "Tooltip", icon: <MousePointer2 size={20} />, description: "Informational hover popup" },
    ],
  },
  {
    title: "Forms",
    description: "Form controls for data input",
    components: [
      { name: "Select", icon: <ChevronRight size={20} />, description: "Dropdown selection" },
      { name: "Checkbox", icon: <CheckSquare size={20} />, description: "Toggleable check option" },
      { name: "Radio", icon: <Circle size={20} />, description: "Single selection option" },
      { name: "Switch", icon: <ToggleLeft size={20} />, description: "Binary toggle switch" },
    ],
  },
  {
    title: "Navigation",
    description: "Components for navigating content",
    components: [
      { name: "Tabs", icon: <PanelTop size={20} />, description: "Tabbed content interface" },
      { name: "Accordion", icon: <ChevronLeft size={20} />, description: "Collapsible content sections" },
      { name: "Dropdown", icon: <ChevronRight size={20} />, description: "Floating action menu" },
      { name: "Pagination", icon: <ChevronLeft size={20} />, description: "Page navigation" },
      { name: "Breadcrumb", icon: <Layers size={20} />, description: "Hierarchical navigation" },
    ],
  },
  {
    title: "Application",
    description: "Components for building full applications",
    components: [
      { name: "Avatar", icon: <User size={20} />, description: "User profile image" },
      { name: "Drawer", icon: <PanelLeft size={20} />, description: "Slide-in side panel" },
      { name: "Table", icon: <Table size={20} />, description: "Data table component" },
      { name: "EmptyState", icon: <Inbox size={20} />, description: "No content placeholder" },
      { name: "StatCard", icon: <BarChart3 size={20} />, description: "Statistics display card" },
    ],
  },
];

const ComponentsOverviewPage = () => {
  const navigate = useNavigate();

  return (
    <div className="max-w-4xl">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Components</h1>
        <p className="text-[var(--text-secondary)] text-lg">
          Browse all available EaseUI components. Click any component to view its documentation.
        </p>
      </div>

      <div className="space-y-8">
        {sections.map((section) => (
          <section key={section.title}>
            <h2 className="text-xl font-semibold text-[var(--text)] mb-1">{section.title}</h2>
            <p className="text-sm text-[var(--text-muted)] mb-4">{section.description}</p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {section.components.map((comp) => (
                <button
                  key={comp.name}
                  onClick={() => navigate(`/components/${comp.name.toLowerCase().replace(" ", "-")}`)}
                  className="flex items-start gap-3 p-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] hover:border-[var(--primary)] hover:shadow-md transition-all text-left group"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--primary-light)] text-[var(--primary)] flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform">
                    {comp.icon}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-medium text-[var(--text)] group-hover:text-[var(--primary)] transition-colors">{comp.name}</h3>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5 truncate">{comp.description}</p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default ComponentsOverviewPage;
