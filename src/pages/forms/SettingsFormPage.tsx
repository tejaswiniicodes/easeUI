import { useState } from "react";
import { Save } from "lucide-react";
import { Select } from "@/components/Select/Select";
import { Input } from "@/components/Input/Input";
import { Switch } from "@/components/Switch/Switch";

const SettingsFormPage = () => {
  const [settings, setSettings] = useState({
    username: "",
    email: "",
    language: "",
    timezone: "",
    emailNotifications: true,
    pushNotifications: false,
    marketingEmails: false,
  });
  const [saved, setSaved] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
  };

  return (
    <div className="max-w-2xl py-3 sm:py-6">
      <p className="mb-2 text-sm font-semibold uppercase tracking-[0.16em] text-[var(--primary)]">Forms</p>
      <h1 className="text-3xl font-bold tracking-tight text-[var(--foreground)] mb-2">Settings Form</h1>
      <p className="text-[var(--text-secondary)] mb-8">
        Manage your account settings and preferences.
      </p>

      <form onSubmit={handleSubmit} className="space-y-8">
        {/* Profile Section */}
        <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
          <h2 className="text-lg font-semibold mb-4">Profile</h2>
          <div className="space-y-4">
            <Input
              label="Username"
              placeholder="johndoe"
              value={settings.username}
              onChange={(e) => setSettings({ ...settings, username: e.target.value })}
            />
            <Input
              label="Email"
              type="email"
              placeholder="john@example.com"
              value={settings.email}
              onChange={(e) => setSettings({ ...settings, email: e.target.value })}
            />
          </div>
        </div>

        {/* Preferences Section */}
        <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
          <h2 className="text-lg font-semibold mb-4">Preferences</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Language</label>
              <Select
                options={[
                  { value: "en", label: "English" },
                  { value: "es", label: "Spanish" },
                  { value: "fr", label: "French" },
                  { value: "de", label: "German" },
                ]}
                value={settings.language}
                onChange={(value) => setSettings({ ...settings, language: value })}
                placeholder="Select language"
              />
            </div>
            <div>
              <label className="block text-sm font-medium mb-1.5">Timezone</label>
              <Select
                options={[
                  { value: "utc", label: "UTC (Coordinated Universal Time)" },
                  { value: "est", label: "EST (Eastern Standard Time)" },
                  { value: "pst", label: "PST (Pacific Standard Time)" },
                  { value: "cet", label: "CET (Central European Time)" },
                ]}
                value={settings.timezone}
                onChange={(value) => setSettings({ ...settings, timezone: value })}
                placeholder="Select timezone"
              />
            </div>
          </div>
        </div>

        {/* Notifications Section */}
        <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
          <h2 className="text-lg font-semibold mb-4">Notifications</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Email notifications</p>
                <p className="text-xs text-[var(--text-secondary)]">Receive email updates about your account</p>
              </div>
              <Switch
                checked={settings.emailNotifications}
                onChange={(e) => setSettings({ ...settings, emailNotifications: e.target.checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Push notifications</p>
                <p className="text-xs text-[var(--text-secondary)]">Receive push notifications on your device</p>
              </div>
              <Switch
                checked={settings.pushNotifications}
                onChange={(e) => setSettings({ ...settings, pushNotifications: e.target.checked })}
              />
            </div>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Marketing emails</p>
                <p className="text-xs text-[var(--text-secondary)]">Receive emails about new features and updates</p>
              </div>
              <Switch
                checked={settings.marketingEmails}
                onChange={(e) => setSettings({ ...settings, marketingEmails: e.target.checked })}
              />
            </div>
          </div>
        </div>

        <button
          type="submit"
          className="flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-medium text-[var(--primary-foreground)] transition-opacity hover:opacity-90"
        >
          <Save size={16} />
          Save Settings
        </button>
        {saved && <p role="status" className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3 text-sm text-emerald-700 dark:text-emerald-300">Settings saved in this live demo.</p>}
      </form>
    </div>
  );
};

export default SettingsFormPage;
