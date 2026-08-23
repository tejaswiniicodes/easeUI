import { Camera, Mail, MapPin, Calendar, Bell, Shield, Palette, Globe } from "lucide-react";

const ProfilePage = () => {
  return (
    <div className="max-w-4xl mx-auto py-12 space-y-8">
      <div>
        <h1 className="text-2xl font-bold">Profile Settings</h1>
        <p className="text-[var(--text-secondary)]">Manage your account settings and preferences.</p>
      </div>

      {/* Profile Header */}
      <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-5">
          <div className="relative">
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white text-2xl font-bold">
              JD
            </div>
            <button className="absolute -bottom-1 -right-1 w-7 h-7 rounded-full bg-[var(--bg)] border border-[var(--border)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors">
              <Camera size={14} />
            </button>
          </div>
          <div className="flex-1">
            <h2 className="text-lg font-semibold">John Doe</h2>
            <p className="text-sm text-[var(--text-secondary)]">Full Stack Developer</p>
            <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-[var(--text-secondary)]">
              <span className="flex items-center gap-1"><Mail size={14} /> john@example.com</span>
              <span className="flex items-center gap-1"><MapPin size={14} /> San Francisco, CA</span>
              <span className="flex items-center gap-1"><Calendar size={14} /> Joined March 2024</span>
            </div>
          </div>
          <button className="px-4 py-2 rounded-lg border border-[var(--border)] text-sm font-medium hover:bg-[var(--bg-secondary)] transition-colors">
            Edit Profile
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Settings Sidebar */}
        <div className="lg:col-span-1 space-y-1">
          {[
            { icon: <Globe size={18} />, label: "General", active: true },
            { icon: <Bell size={18} />, label: "Notifications", active: false },
            { icon: <Shield size={18} />, label: "Security", active: false },
            { icon: <Palette size={18} />, label: "Appearance", active: false },
          ].map((item) => (
            <div
              key={item.label}
              className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm cursor-pointer transition-colors ${
                item.active
                  ? "bg-[var(--primary-light)] text-[var(--primary)] font-medium"
                  : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text)]"
              }`}
            >
              {item.icon}
              {item.label}
            </div>
          ))}
        </div>

        {/* Settings Content */}
        <div className="lg:col-span-2 space-y-6">
          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <h3 className="font-semibold mb-4">Personal Information</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">First Name</label>
                <input
                  type="text"
                  defaultValue="John"
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Last Name</label>
                <input
                  type="text"
                  defaultValue="Doe"
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  type="email"
                  defaultValue="john@example.com"
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1.5">Phone</label>
                <input
                  type="tel"
                  defaultValue="+1 (555) 000-0000"
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-all"
                />
              </div>
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium mb-1.5">Bio</label>
                <textarea
                  rows={3}
                  defaultValue="Full-stack developer passionate about building great user experiences."
                  className="w-full px-3 py-2 rounded-lg border border-[var(--border)] bg-[var(--bg)] text-sm outline-none focus:border-[var(--primary)] focus:ring-2 focus:ring-[var(--primary)]/20 transition-all resize-none"
                />
              </div>
            </div>
          </div>

          <div className="p-6 rounded-xl border border-[var(--border)] bg-[var(--bg)]">
            <h3 className="font-semibold mb-4">Preferences</h3>
            <div className="space-y-4">
              {[
                { label: "Email notifications", desc: "Receive email updates about your account activity" },
                { label: "Marketing emails", desc: "Receive emails about new features and updates" },
                { label: "Security alerts", desc: "Get notified about suspicious activity on your account" },
              ].map((pref) => (
                <div key={pref.label} className="flex items-center justify-between py-2">
                  <div>
                    <p className="text-sm font-medium">{pref.label}</p>
                    <p className="text-xs text-[var(--text-secondary)]">{pref.desc}</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-[var(--primary)]/20 rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-[var(--primary)]"></div>
                  </label>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3">
            <button className="px-4 py-2 rounded-lg border border-[var(--border)] text-sm font-medium hover:bg-[var(--bg-secondary)] transition-colors">
              Cancel
            </button>
            <button className="px-4 py-2 rounded-lg bg-[var(--primary)] text-white text-sm font-medium hover:opacity-90 transition-opacity">
              Save Changes
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
