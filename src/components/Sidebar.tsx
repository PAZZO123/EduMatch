import React from 'react';
import {
  LayoutDashboard,
  Users,
  School,
  GitBranch,
  BarChart3,
  CheckSquare,
  Settings,
  Compass,
  ExternalLink,
  LogOut,
  Sparkles,
  Shield,
  Database,
  FileDown,
  History as HistoryIcon,
  X
} from 'lucide-react';
import { authService, UserAccount } from '../services/auth';
import { RoleBadge } from './RoleBadge';
import logoMark from '../assets/logo.svg';

interface SidebarProps {
  currentView: string;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  onSelectView: (view: string) => void;
  onOpenLanding: () => void;
  onOpenSettings: () => void;
  onLogout: () => void;
  pendingReviewCount: number;
}

interface NavItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  badge?: number;
  action?: () => void;
}

interface NavSection {
  heading: string;
  items: NavItem[];
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentView,
  mobileOpen,
  onCloseMobile,
  onSelectView,
  onOpenLanding,
  onOpenSettings,
  onLogout,
  pendingReviewCount
}) => {
  const currentUser: UserAccount | null = authService.getCurrentUser();
  const userRole = currentUser?.role || 'Super Administrator';

  const rawNavSections: NavSection[] = [
    {
      heading: 'Overview',
      items: [
        { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
        { id: 'data', label: 'Data & Cohort', icon: Database }
      ]
    },
    {
      heading: 'Placement',
      items: [
        { id: 'students', label: userRole === 'School Administrator' ? 'Assigned Students' : 'Students', icon: Users },
        { id: 'schools', label: userRole === 'School Administrator' ? 'School Quota' : 'Schools', icon: School },
        { id: 'placement', label: 'Placements', icon: GitBranch, badge: pendingReviewCount > 0 ? pendingReviewCount : undefined },
        { id: 'review', label: 'Review & Export', icon: FileDown },
        { id: 'history', label: 'History', icon: HistoryIcon }
      ]
    },
    {
      heading: 'Intelligence',
      items: [
        { id: 'responsible_ai', label: 'AI Recommendations', icon: Sparkles },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 }
      ]
    },
    {
      heading: 'Administration',
      items: [
        { id: 'users', label: 'User Management', icon: Shield },
        { id: 'acceptance', label: 'Acceptance Gate', icon: CheckSquare },
        { id: 'settings', label: 'Settings', icon: Settings, action: onOpenSettings }
      ]
    }
  ];

  const filteredSections = rawNavSections
    .map(section => ({
      ...section,
      items: section.items.filter(item => authService.hasPermission(userRole, item.id))
    }))
    .filter(section => section.items.length > 0);

  const initials = currentUser
    ? currentUser.name.split(' ').map(n => n[0]).join('').slice(0, 2)
    : 'AU';

  return (
    <aside
      id="admin-sidebar"
      aria-label="Administration navigation"
      className={`fixed inset-y-0 left-0 z-50 w-[min(17rem,86vw)] shrink-0 bg-[#87CEEB] text-[#0f172a] flex flex-col h-dvh select-none shadow-2xl transition-transform duration-300 ease-out lg:static lg:z-auto lg:w-60 lg:translate-x-0 ${
        mobileOpen ? 'translate-x-0 visible' : '-translate-x-full invisible pointer-events-none lg:visible lg:pointer-events-auto'
      }`}
    >
      {/* Top Branding Section - fixed above the scrolling navigation */}
      <div className="shrink-0">
        <div className="flex items-center gap-3 bg-white px-3 py-2.5">
          <div className="shrink-0">
            <img src={logoMark} alt="" className="h-11 w-11 lg:h-12 lg:w-12 object-contain" />
          </div>

          <div className="min-w-0 flex-1">
            <div className="text-brand font-bold text-lg tracking-tight leading-tight flex items-center gap-1">
              <span>EduMatch</span>
              <span className="text-accent-text">AI</span>
            </div>
          </div>

          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="lg:hidden shrink-0 p-2 -mr-1 rounded-full text-[#64748B] hover:text-brand hover:bg-slate-100 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Only this area scrolls; the branding row above stays put */}
      <div className="admin-nav-scroll flex-1 min-h-0 overflow-y-auto px-4 pb-4 sm:px-5">
        {/* Role-Filtered Navigation Groups */}
        <nav className="mt-5 space-y-5">
          {filteredSections.map((section, idx) => (
            <div key={idx} className="space-y-1">
              <div className="px-3 text-[11px] font-semibold text-[#0f172a]/70">
                {section.heading}
              </div>
              <div className="space-y-0.5">
                {section.items.map(item => {
                  const Icon = item.icon;
                  const isActive = currentView === item.id;

                  return (
                    <button
                      key={item.id}
                      onClick={() => {
                        if (item.action) {
                          item.action();
                        } else {
                          onSelectView(item.id);
                        }
                        onCloseMobile();
                      }}
                      aria-current={isActive ? 'page' : undefined}
                      className={`relative w-full flex items-center justify-between px-3 py-2 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                        isActive
                          ? 'bg-white text-brand font-bold'
                          : 'text-[#0f172a] hover:text-brand hover:bg-white/40'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-brand' : 'text-[#0f172a]'}`} />
                        <span className="truncate">{item.label}</span>
                      </div>

                      {item.badge !== undefined && (
                        <span className="px-1.5 py-0.2 text-[10px] font-mono font-bold rounded-full bg-amber-600 text-white">
                          {item.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Officer Profile & Public Page Link */}
      <div className="shrink-0 p-4 border-t border-black/10 space-y-3">
        <button
          onClick={onOpenLanding}
          className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-full text-xs font-medium text-[#0f172a] hover:text-brand hover:bg-white/40 transition-colors cursor-pointer"
        >
          <div className="flex items-center gap-2">
            <Compass className="w-3.5 h-3.5 text-[#0f172a]" />
            <span>Public Site</span>
          </div>
          <ExternalLink className="w-3 h-3 text-[#0f172a]/70" />
        </button>

        {/* Dynamic Role-Aware Profile Card */}
        <div className="p-2.5 rounded-xl bg-white/45 border border-white/60 space-y-2 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-full bg-white text-brand flex items-center justify-center text-xs font-bold shrink-0 shadow-xs">
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-[#0f172a] text-xs font-bold truncate leading-tight">
                {currentUser?.name || 'Administrator'}
              </div>
              <div className="text-[10px] text-[#0f172a]/70 truncate leading-tight mt-0.5">
                {currentUser?.email || 'admin@edumatch.rw'}
              </div>
            </div>
          </div>

          <div className="pt-0.5">
            <RoleBadge role={userRole} size="sm" />
          </div>

          <button
            onClick={onLogout}
            className="w-full mt-1 py-1 px-2 text-[11px] font-semibold text-rose-700 hover:text-rose-900 hover:bg-white/50 rounded-full transition-colors flex items-center justify-center gap-1.5 cursor-pointer border border-rose-400/40"
          >
            <LogOut className="w-3 h-3" />
            <span>Logout</span>
          </button>
        </div>
      </div>
    </aside>
  );
};
