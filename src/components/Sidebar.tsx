import React from 'react';
import { 
  LayoutDashboard, 
  DoorOpen, 
  Sparkles, 
  Briefcase, 
  GraduationCap,
  Globe,
  FileCode, 
  ExternalLink
} from 'lucide-react';
import { SprintOLogo } from './SprintOLogo';

export type ActiveTab = 'dashboard' | 'rooms' | 'courses' | 'services' | 'virtual_office' | 'virtual_services' | 'sheets_studio';

interface SidebarProps {
  activeTab: ActiveTab;
  onTabChange: (tab: ActiveTab) => void;
  counts: {
    rooms: number;
    courses: number;
    services: number;
    virtualOffices: number;
    virtualServices: number;
  };
  onOpenClientPreview: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  counts,
  onOpenClientPreview
}) => {
  const menuItems = [
    {
      id: 'dashboard' as ActiveTab,
      label: 'نظرة عامة والملخص',
      icon: LayoutDashboard,
      badge: null,
      description: 'إحصائيات وحالة المزامنة'
    },
    {
      id: 'rooms' as ActiveTab,
      label: 'غرف الاجتماعات والمساحات',
      icon: DoorOpen,
      badge: counts.rooms,
      description: 'إضافة وتعديل القاعات والغرف'
    },
    {
      id: 'courses' as ActiveTab,
      label: 'الكورسات والورش التدريبية',
      icon: GraduationCap,
      badge: counts.courses,
      description: 'دورات تطوير الأعمال والمهارات'
    },
    {
      id: 'services' as ActiveTab,
      label: 'الخدمات المرفقية والضيافة',
      icon: Sparkles,
      badge: counts.services,
      description: 'الإنترنت، الضيافة، والطباعة'
    },
    {
      id: 'virtual_office' as ActiveTab,
      label: 'باقات المكتب الافتراضي',
      icon: Briefcase,
      badge: counts.virtualOffices,
      description: 'العنوان التجاري والسجل الرسمي'
    },
    {
      id: 'virtual_services' as ActiveTab,
      label: 'الخدمات الافتراضية والبرمجية',
      icon: Globe,
      badge: counts.virtualServices,
      description: 'المحاسبة، القانون، والرد الهاتفي'
    },
    {
      id: 'sheets_studio' as ActiveTab,
      label: 'كود وسكريبت Google Sheets',
      icon: FileCode,
      badge: 'Code.gs',
      description: 'تنسيق الشيت ورابط Webhook'
    }
  ];

  return (
    <aside className="w-full lg:w-72 bg-white border-b lg:border-b-0 lg:border-l border-slate-200 text-slate-700 p-5 flex flex-col justify-between shrink-0">
      
      <div className="space-y-6">
        {/* Workspace Brand Card with Official SprintO Logo */}
        <div className="p-3.5 bg-gradient-to-br from-purple-950 via-purple-900 to-indigo-950 text-white rounded-2xl flex items-center justify-between shadow-sm border border-purple-800/40">
          <div className="flex items-center gap-2.5">
            <SprintOLogo size="sm" variant="icon" />
            <div>
              <div className="flex items-center gap-1">
                <h2 className="text-sm font-black tracking-wide text-white">Sprint<span className="text-amber-400">O</span></h2>
                <span className="text-[9px] font-bold bg-amber-400 text-purple-950 px-1.5 py-0.2 rounded-full">CoWorking</span>
              </div>
              <p className="text-[10px] text-amber-300/90 font-medium">Start To Achieve 🏁</p>
            </div>
          </div>
          <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse" title="لوحة التحكم جاهزة"></span>
        </div>

        {/* Navigation Items */}
        <nav className="space-y-1.5">
          <p className="px-3 text-[11px] font-bold text-purple-900/60 uppercase tracking-wider mb-2">
            أقسام لوحة التحكم
          </p>
          
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onTabChange(item.id)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-medium transition-all group ${
                  isActive
                    ? 'bg-purple-50 text-purple-950 font-bold border border-purple-200 shadow-xs'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className={`w-4 h-4 shrink-0 transition-colors ${
                    isActive ? 'text-purple-700' : 'text-slate-400 group-hover:text-purple-700'
                  }`} />
                  <div className="text-right truncate">
                    <p className="truncate leading-tight">{item.label}</p>
                    <p className={`text-[10px] font-normal truncate mt-0.5 ${
                      isActive ? 'text-purple-700/80' : 'text-slate-400'
                    }`}>
                      {item.description}
                    </p>
                  </div>
                </div>

                {item.badge !== null && (
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold shrink-0 ${
                    isActive
                      ? 'bg-purple-800 text-amber-300'
                      : 'bg-slate-100 text-slate-600 group-hover:bg-slate-200 group-hover:text-slate-900'
                  }`}>
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Footer Banner */}
      <div className="mt-8 pt-4 border-t border-slate-200 space-y-3">
        <div className="p-4 bg-purple-950 text-white rounded-2xl border border-purple-900 shadow-md">
          <p className="text-xs text-amber-400 font-bold mb-1">
            💡 مزامنة SprintO المباشرة:
          </p>
          <p className="text-[11px] text-purple-200 leading-relaxed">
            عند تعديل أي خدمات أو غرف، اضغط "رفع الداتا" لتحديث شيت Google Sheets وموقع العميل تلقائياً.
          </p>
        </div>

        <button
          onClick={onOpenClientPreview}
          className="w-full flex items-center justify-center gap-2 p-2.5 bg-amber-400 hover:bg-amber-500 text-purple-950 font-black text-xs rounded-xl transition-all shadow-xs"
        >
          <ExternalLink className="w-3.5 h-3.5 text-purple-950" />
          <span>كتالوج العميل والموقع العام</span>
        </button>
      </div>

    </aside>
  );
};
