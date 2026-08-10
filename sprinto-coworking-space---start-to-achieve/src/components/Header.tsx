import React from 'react';
import { RefreshCw, CheckCircle2, AlertCircle, ExternalLink, ShieldCheck, Database, Layers, Image as ImageIcon } from 'lucide-react';
import { GoogleSheetConfig } from '../types';
import { SprintOLogo } from './SprintOLogo';

interface HeaderProps {
  config: GoogleSheetConfig;
  onSyncNow: () => void;
  isSyncing: boolean;
  onOpenClientPreview: () => void;
  onOpenSheetsStudio: () => void;
  onOpenImageConverter: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  config,
  onSyncNow,
  isSyncing,
  onOpenClientPreview,
  onOpenSheetsStudio,
  onOpenImageConverter,
}) => {
  return (
    <header className="sticky top-0 z-30 bg-white border-b border-purple-100 shadow-xs text-slate-800 px-4 lg:px-8 py-3">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Brand & App Title with Official SprintO Logo */}
        <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-start">
          <div className="flex items-center gap-3">
            <SprintOLogo size="md" variant="full" />
            <div className="hidden md:block h-8 w-px bg-slate-200 mx-1"></div>
            <div className="hidden md:block">
              <span className="px-2.5 py-0.5 text-[10px] font-bold bg-purple-100 text-purple-900 border border-purple-200 rounded-full">
                Start To Achieve 🏁
              </span>
              <p className="text-[11px] text-slate-500 mt-0.5">
                لوحة تحكم وتوجيه بيانات Google Sheets والموقع الرسمي
              </p>
            </div>
          </div>
        </div>

        {/* Sync Status & Quick Actions */}
        <div className="flex items-center flex-wrap gap-2.5 w-full sm:w-auto justify-end">
          
          {/* Google Sheets Status Badge */}
          <button
            onClick={onOpenSheetsStudio}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-bold transition-all border ${
              config.status === 'connected'
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-rose-50 text-rose-800 border-rose-200 hover:bg-rose-100'
            }`}
            title="انقر لفتح إعدادات وسكريبت جوجل شيت"
          >
            <Database className="w-3.5 h-3.5" />
            <span className="relative flex h-2 w-2">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                config.status === 'connected' ? 'bg-emerald-400' : 'bg-rose-400'
              }`}></span>
              <span className={`relative inline-flex rounded-full h-2 w-2 ${
                config.status === 'connected' ? 'bg-emerald-600' : 'bg-rose-600'
              }`}></span>
            </span>
            <span>
              {config.status === 'connected' ? 'ربط جوجل شيت نشط' : 'جوجل شيت غير متصل'}
            </span>
          </button>

          {/* Image Converter Tool Button */}
          <button
            onClick={onOpenImageConverter}
            className="flex items-center gap-2 px-3 py-1.5 bg-purple-50 hover:bg-purple-100 text-purple-900 border border-purple-200 text-xs font-bold rounded-lg transition-all active:scale-95"
            title="رفع صورة وتحويلها إلى رابط"
          >
            <ImageIcon className="w-3.5 h-3.5 text-purple-700" />
            <span>رفع وتحويل صورة لرابط 🖼️</span>
          </button>

          {/* Sync Button */}
          <button
            onClick={onSyncNow}
            disabled={isSyncing}
            className="flex items-center gap-2 px-3.5 py-1.5 bg-white hover:bg-purple-50 text-purple-950 border border-purple-200 text-xs font-bold rounded-lg transition-all active:scale-95 shadow-xs disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 text-purple-700 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'جاري المزامنة...' : 'رفع الداتا لـ Google Sheet'}</span>
          </button>

          {/* Client Web App Live Preview Button */}
          <button
            onClick={onOpenClientPreview}
            className="flex items-center gap-2 px-4 py-1.5 bg-amber-400 hover:bg-amber-500 text-purple-950 text-xs font-black rounded-lg shadow-sm transition-all active:scale-95"
          >
            <ExternalLink className="w-3.5 h-3.5 text-purple-950" />
            <span>معاينة موقع العميل</span>
          </button>
        </div>

      </div>
    </header>
  );
};
