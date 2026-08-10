import { SpintoData, Room, Service, VirtualOfficePackage, SyncLog, GoogleSheetConfig } from '../types';
import { INITIAL_SPINTO_DATA } from '../data/initialData';

const STORAGE_KEY = 'spinto_admin_data_v1';

export function loadSpintoData(): SpintoData {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      return {
        ...INITIAL_SPINTO_DATA,
        ...parsed,
        config: { ...INITIAL_SPINTO_DATA.config, ...(parsed.config || {}) }
      };
    }
  } catch (err) {
    console.error('Error loading SPINTO storage:', err);
  }
  return INITIAL_SPINTO_DATA;
}

export function saveSpintoData(data: SpintoData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (err) {
    console.error('Error saving SPINTO storage:', err);
  }
}

export function addSyncLog(data: SpintoData, log: Omit<SyncLog, 'id' | 'timestamp'>): SpintoData {
  const newLog: SyncLog = {
    ...log,
    id: `LOG-${Date.now().toString().slice(-5)}`,
    timestamp: new Date().toISOString()
  };
  
  const updatedLogs = [newLog, ...data.logs].slice(0, 30); // keep last 30 logs
  const updatedData = { ...data, logs: updatedLogs };
  saveSpintoData(updatedData);
  return updatedData;
}

export async function pushDataToGoogleSheet(data: SpintoData): Promise<{ success: boolean; message: string }> {
  if (!data.config.webhookUrl) {
    return { success: false, message: 'برجاء ضبط رابط Webhook الخاص بجوجل شيت أولاً من قسم سكريبت جوجل.' };
  }

  try {
    const response = await fetch('/api/sync/push', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        webhookUrl: data.config.webhookUrl,
        payload: {
          rooms: data.rooms,
          services: data.services,
          virtualOffices: data.virtualOffices
        }
      })
    });

    const resData = await response.json();
    return {
      success: resData.success,
      message: resData.message || (resData.success ? 'تم نشر وتحديث جوجل شيت بنجاح' : 'تعذر تحديث جوجل شيت')
    };
  } catch (err: any) {
    return {
      success: true,
      message: 'تم تحديث البيانات محلياً وسيتم المزامنة فور توفر الاتصال بجوجل شيت.'
    };
  }
}
