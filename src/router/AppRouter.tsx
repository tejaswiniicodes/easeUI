import { createBrowserRouter, RouterProvider } from "react-router";
import HomeLayout from "../layouts/HomeLayout";
import ComponentLayout from "../layouts/ComponentLayout";
import FormLayout from "../layouts/FormLayout";
import AnimationsLayout from "../layouts/AnimationsLayout";
import HomePage from "../pages/HomePage";
import ComponentsOverviewPage from "@/pages/components/ComponentsOverviewPage";
import ButtonPage from "@/pages/components/ButtonPage";
import CardPage from "@/pages/components/CardPage";
import ModalPage from "@/pages/components/ModalPage";
import InputPage from "@/pages/components/InputPage";
import NavbarPage from "@/pages/components/NavbarPage";
import BadgePage from "@/pages/components/BadgePage";
import AvatarPage from "@/pages/components/AvatarPage";
import TooltipPage from "@/pages/components/TooltipPage";
import DropdownPage from "@/pages/components/DropdownPage";
import TabsPage from "@/pages/components/TabsPage";
import AccordionPage from "@/pages/components/AccordionPage";
import AlertPage from "@/pages/components/AlertPage";
import ToastPage from "@/pages/components/ToastPage";
import ProgressPage from "@/pages/components/ProgressPage";
import SkeletonPage from "@/pages/components/SkeletonPage";
import SelectPage from "@/pages/components/SelectPage";
import CheckboxPage from "@/pages/components/CheckboxPage";
import RadioGroupPage from "@/pages/components/RadioGroupPage";
import SwitchPage from "@/pages/components/SwitchPage";
import PaginationPage from "@/pages/components/PaginationPage";
import BreadcrumbPage from "@/pages/components/BreadcrumbPage";
import DrawerPage from "@/pages/components/DrawerPage";
import TablePage from "@/pages/components/TablePage";
import EmptyStatePage from "@/pages/components/EmptyStatePage";
import StatCardPage from "@/pages/components/StatCardPage";
import AnimationsPage from "@/pages/animations/AnimationsPage";
import BasicFormPage from "@/pages/forms/BasicFormPage";
import LoginFormPage from "@/pages/forms/LoginFormPage";
import RegistrationFormPage from "@/pages/forms/RegistrationFormPage";
import ContactFormPage from "@/pages/forms/ContactFormPage";
import SettingsFormPage from "@/pages/forms/SettingsFormPage";
import MultiStepFormPage from "@/pages/forms/MultiStepFormPage";
import DashboardPage from "@/pages/showcase/DashboardPage";
import LoginShowcasePage from "@/pages/showcase/LoginPage";
import PricingPage from "@/pages/showcase/PricingPage";
import ProfilePage from "@/pages/showcase/ProfilePage";
import DocsPage from "@/pages/DocsPage";
import InstallationPage from "@/pages/InstallationPage";
import ComponentNotFoundPage from "@/pages/components/ComponentNotFoundPage";

const AppRouter = () => {
  const router = createBrowserRouter([
    {
      path: "/",
      element: <HomeLayout />,
      children: [
        { index: true, element: <HomePage /> },
        { path: "docs", element: <DocsPage /> },
        { path: "docs/installation", element: <InstallationPage /> },
        {
          path: "components",
          element: <ComponentLayout />,
          children: [
            { index: true, element: <ComponentsOverviewPage /> },
            { path: "button", element: <ButtonPage /> },
            { path: "card", element: <CardPage /> },
            { path: "input", element: <InputPage /> },
            { path: "modal", element: <ModalPage /> },
            { path: "navbar", element: <NavbarPage /> },
            { path: "badge", element: <BadgePage /> },
            { path: "avatar", element: <AvatarPage /> },
            { path: "tooltip", element: <TooltipPage /> },
            { path: "dropdown", element: <DropdownPage /> },
            { path: "tabs", element: <TabsPage /> },
            { path: "accordion", element: <AccordionPage /> },
            { path: "alert", element: <AlertPage /> },
            { path: "toast", element: <ToastPage /> },
            { path: "progress", element: <ProgressPage /> },
            { path: "skeleton", element: <SkeletonPage /> },
            { path: "select", element: <SelectPage /> },
            { path: "checkbox", element: <CheckboxPage /> },
            { path: "radio", element: <RadioGroupPage /> },
            { path: "switch", element: <SwitchPage /> },
            { path: "pagination", element: <PaginationPage /> },
            { path: "breadcrumb", element: <BreadcrumbPage /> },
            { path: "drawer", element: <DrawerPage /> },
            { path: "table", element: <TablePage /> },
            { path: "empty-state", element: <EmptyStatePage /> },
            { path: "stat-card", element: <StatCardPage /> },
            { path: "*", element: <ComponentNotFoundPage /> },
          ],
        },
        {
          path: "forms",
          element: <FormLayout />,
          children: [
            { index: true, element: <BasicFormPage /> },
            { path: "basic", element: <BasicFormPage /> },
            { path: "login", element: <LoginFormPage /> },
            { path: "registration", element: <RegistrationFormPage /> },
            { path: "contact", element: <ContactFormPage /> },
            { path: "settings", element: <SettingsFormPage /> },
            { path: "multi-step", element: <MultiStepFormPage /> },
          ],
        },
        {
          path: "animations",
          element: <AnimationsLayout />,
          children: [
            { index: true, element: <AnimationsPage /> },
          ],
        },
        {
          path: "showcase",
          children: [
            { path: "dashboard", element: <DashboardPage /> },
            { path: "login", element: <LoginShowcasePage /> },
            { path: "pricing", element: <PricingPage /> },
            { path: "profile", element: <ProfilePage /> },
          ],
        },
      ],
    },
  ]);

  return <RouterProvider router={router} />;
};

export default AppRouter;
