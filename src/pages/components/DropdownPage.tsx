import { DropdownMenu, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/DropdownMenu/DropdownMenu";
import { Button } from "@/components/Button/Button";
import { User, Settings, LogOut } from "lucide-react";

const DropdownPage = () => {
  return (
    <div className="max-w-2xl">
      <h1 className="text-3xl font-bold text-[var(--text)] mb-2">Dropdown Menu</h1>
      <p className="text-[var(--text-secondary)] text-lg mb-8">
        A floating menu that opens on click for actions and navigation.
      </p>

      <div className="space-y-8">
        <section>
          <h2 className="text-xl font-semibold text-[var(--text)] mb-4">Basic Dropdown</h2>
          <DropdownMenu
            trigger={
              <DropdownMenuTrigger>
                <Button variant="outline">Open Menu</Button>
              </DropdownMenuTrigger>
            }
          >
            <DropdownMenuLabel>My Account</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => alert("Profile clicked")}>
              <User size={16} /> Profile
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => alert("Settings clicked")}>
              <Settings size={16} /> Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => alert("Logout clicked")}>
              <LogOut size={16} /> Logout
            </DropdownMenuItem>
          </DropdownMenu>
        </section>
      </div>
    </div>
  );
};

export default DropdownPage;
