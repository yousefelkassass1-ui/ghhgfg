import React, { useState } from 'react';
import { Header } from './components/Header';
import { Sidebar, ActiveTab } from './components/Sidebar';
import { DashboardOverview } from './components/DashboardOverview';
import { RoomsManager } from './components/RoomsManager';
import { CoursesManager } from './components/CoursesManager';
import { ServicesManager } from './components/ServicesManager';
import { VirtualOfficeManager } from './components/VirtualOfficeManager';
import { VirtualServicesManager } from './components/VirtualServicesManager';
import { GoogleSheetsStudio } from './components/GoogleSheetsStudio';
import { ClientPreviewModal } from './components/ClientPreviewModal';
import { ImageConverterModal } from './components/modals/ImageConverterModal';

import { RoomModal } from './components/modals/RoomModal';
import { CourseModal } from './components/modals/CourseModal';
import { ServiceModal } from './components/modals/ServiceModal';
import { PackageModal } from './components/modals/PackageModal';
import { VirtualServiceModal } from './components/modals/VirtualServiceModal';
import { DeleteConfirmModal } from './components/modals/DeleteConfirmModal';

import { 
  SpintoData, 
  Room, 
  Course,
  Service, 
  VirtualOfficePackage, 
  VirtualService,
  RoomStatus 
} from './types';
import { loadSpintoData, saveSpintoData, addSyncLog, pushDataToGoogleSheet } from './lib/storage';

export default function App() {
  const [data, setData] = useState<SpintoData>(loadSpintoData);
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [isSyncing, setIsSyncing] = useState(false);
  const [isClientPreviewOpen, setIsClientPreviewOpen] = useState(false);
  const [imageConverterOpen, setImageConverterOpen] = useState(false);

  // Toast state
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modals state
  const [roomModalOpen, setRoomModalOpen] = useState(false);
  const [editingRoom, setEditingRoom] = useState<Room | null>(null);

  const [courseModalOpen, setCourseModalOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);

  const [serviceModalOpen, setServiceModalOpen] = useState(false);
  const [editingService, setEditingService] = useState<Service | null>(null);

  const [packageModalOpen, setPackageModalOpen] = useState(false);
  const [editingPackage, setEditingPackage] = useState<VirtualOfficePackage | null>(null);

  const [virtualServiceModalOpen, setVirtualServiceModalOpen] = useState(false);
  const [editingVirtualService, setEditingVirtualService] = useState<VirtualService | null>(null);

  // Delete Modal state
  const [deleteModal, setDeleteModal] = useState<{
    isOpen: boolean;
    title: string;
    itemName: string;
    onConfirm: () => void;
  }>({
    isOpen: false,
    title: '',
    itemName: '',
    onConfirm: () => {}
  });

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const updateAndSaveData = (newData: SpintoData) => {
    setData(newData);
    saveSpintoData(newData);
  };

  // Sync to Google Sheet
  const handleSyncNow = async () => {
    setIsSyncing(true);
    const result = await pushDataToGoogleSheet(data);
    setIsSyncing(false);

    const updatedData = addSyncLog(data, {
      action: 'push',
      status: result.success ? 'success' : 'error',
      message: result.message,
      itemsCount: data.rooms.length + (data.courses?.length || 0) + data.services.length + data.virtualOffices.length + (data.virtualServices?.length || 0)
    });

    const finalData = {
      ...updatedData,
      config: {
        ...updatedData.config,
        lastSynced: new Date().toISOString(),
        status: result.success ? ('connected' as const) : ('error' as const)
      }
    };

    updateAndSaveData(finalData);
    showToast(result.message);
  };

  // ROOMS Handlers
  const handleSaveRoom = (room: Room) => {
    const exists = data.rooms.some(r => r.id === room.id);
    let updatedRooms: Room[];
    if (exists) {
      updatedRooms = data.rooms.map(r => r.id === room.id ? room : r);
      showToast(`تم تعديل بيانات الغرفة "${room.name}" بنجاح`);
    } else {
      updatedRooms = [room, ...data.rooms];
      showToast(`تم إضافة الغرفة الجديدة "${room.name}" إلى القائمة`);
    }

    updateAndSaveData({ ...data, rooms: updatedRooms });
  };

  const handleDeleteRoom = (id: string, name: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح غرفة أو مساحة من SprintO',
      itemName: name,
      onConfirm: () => {
        const updatedRooms = data.rooms.filter(r => r.id !== id);
        updateAndSaveData({ ...data, rooms: updatedRooms });
        showToast(`تم مسح الغرفة "${name}" بنجاح`);
      }
    });
  };

  const handleToggleRoomStatus = (id: string, newStatus: RoomStatus) => {
    const updatedRooms = data.rooms.map(r => r.id === id ? { ...r, status: newStatus } : r);
    updateAndSaveData({ ...data, rooms: updatedRooms });
    showToast(`تم تغيير حالة الغرفة إلى ${newStatus}`);
  };

  // COURSES Handlers
  const handleSaveCourse = (course: Course) => {
    const courses = data.courses || [];
    const exists = courses.some(c => c.id === course.id);
    let updatedCourses: Course[];
    if (exists) {
      updatedCourses = courses.map(c => c.id === course.id ? course : c);
      showToast(`تم تعديل الكورس "${course.title}" بنجاح`);
    } else {
      updatedCourses = [course, ...courses];
      showToast(`تم إضافة الكورس الجديد "${course.title}"`);
    }

    updateAndSaveData({ ...data, courses: updatedCourses });
  };

  const handleDeleteCourse = (id: string, title: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح كورس أو ورشة عمل',
      itemName: title,
      onConfirm: () => {
        const updatedCourses = (data.courses || []).filter(c => c.id !== id);
        updateAndSaveData({ ...data, courses: updatedCourses });
        showToast(`تم مسح الكورس "${title}" بنجاح`);
      }
    });
  };

  const handleToggleCourseStatus = (id: string) => {
    const updatedCourses = (data.courses || []).map(c => {
      if (c.id === id) {
        const nextStatus: Course['status'] = c.status === 'active' ? 'completed' : c.status === 'upcoming' ? 'active' : 'active';
        return { ...c, status: nextStatus };
      }
      return c;
    });
    updateAndSaveData({ ...data, courses: updatedCourses });
  };

  // SERVICES Handlers
  const handleSaveService = (service: Service) => {
    const exists = data.services.some(s => s.id === service.id);
    let updatedServices: Service[];
    if (exists) {
      updatedServices = data.services.map(s => s.id === service.id ? service : s);
      showToast(`تم تعديل الخدمة "${service.name}"`);
    } else {
      updatedServices = [...data.services, service];
      showToast(`تم إضافة الخدمة الجديدة "${service.name}"`);
    }

    updateAndSaveData({ ...data, services: updatedServices });
  };

  const handleDeleteService = (id: string, name: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح خدمة من SprintO',
      itemName: name,
      onConfirm: () => {
        const updatedServices = data.services.filter(s => s.id !== id);
        updateAndSaveData({ ...data, services: updatedServices });
        showToast(`تم مسح الخدمة "${name}"`);
      }
    });
  };

  const handleToggleServiceStatus = (id: string) => {
    const updatedServices = data.services.map(s => 
      s.id === id ? { ...s, status: (s.status === 'active' ? 'inactive' : 'active') as 'active' | 'inactive' } : s
    );
    updateAndSaveData({ ...data, services: updatedServices });
  };

  // PACKAGES Handlers
  const handleSavePackage = (pkg: VirtualOfficePackage) => {
    const exists = data.virtualOffices.some(v => v.id === pkg.id);
    let updatedPackages: VirtualOfficePackage[];
    if (exists) {
      updatedPackages = data.virtualOffices.map(v => v.id === pkg.id ? pkg : v);
      showToast(`تم تعديل باقة "${pkg.name}"`);
    } else {
      updatedPackages = [...data.virtualOffices, pkg];
      showToast(`تم إضافة الباقة الجديدة "${pkg.name}"`);
    }

    updateAndSaveData({ ...data, virtualOffices: updatedPackages });
  };

  const handleDeletePackage = (id: string, name: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح باقة مكتب افتراضي',
      itemName: name,
      onConfirm: () => {
        const updatedPackages = data.virtualOffices.filter(v => v.id !== id);
        updateAndSaveData({ ...data, virtualOffices: updatedPackages });
        showToast(`تم مسح الباقة "${name}"`);
      }
    });
  };

  const handleTogglePopularPackage = (id: string) => {
    const updatedPackages = data.virtualOffices.map(v => 
      v.id === id ? { ...v, isPopular: !v.isPopular } : v
    );
    updateAndSaveData({ ...data, virtualOffices: updatedPackages });
  };

  // VIRTUAL SERVICES Handlers
  const handleSaveVirtualService = (service: VirtualService) => {
    const virtualServices = data.virtualServices || [];
    const exists = virtualServices.some(vs => vs.id === service.id);
    let updatedVs: VirtualService[];
    if (exists) {
      updatedVs = virtualServices.map(vs => vs.id === service.id ? service : vs);
      showToast(`تم تعديل الخدمة الافتراضية "${service.name}"`);
    } else {
      updatedVs = [service, ...virtualServices];
      showToast(`تم إضافة الخدمة الافتراضية الجديدة "${service.name}"`);
    }

    updateAndSaveData({ ...data, virtualServices: updatedVs });
  };

  const handleDeleteVirtualService = (id: string, name: string) => {
    setDeleteModal({
      isOpen: true,
      title: 'مسح خدمة افتراضية',
      itemName: name,
      onConfirm: () => {
        const updatedVs = (data.virtualServices || []).filter(vs => vs.id !== id);
        updateAndSaveData({ ...data, virtualServices: updatedVs });
        showToast(`تم مسح الخدمة الافتراضية "${name}"`);
      }
    });
  };

  const handleToggleVirtualServiceStatus = (id: string) => {
    const updatedVs = (data.virtualServices || []).map(vs => 
      vs.id === id ? { ...vs, status: (vs.status === 'active' ? 'inactive' : 'active') as 'active' | 'inactive' } : vs
    );
    updateAndSaveData({ ...data, virtualServices: updatedVs });
  };

  return (
    <div dir="rtl" className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased flex flex-col selection:bg-purple-600 selection:text-white">
      
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-white border border-purple-200 text-purple-950 px-5 py-3 rounded-2xl shadow-xl text-xs font-bold flex items-center gap-2 animate-bounce">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
          <span>✨ {toastMessage}</span>
        </div>
      )}

      {/* Main Header */}
      <Header
        config={data.config}
        onSyncNow={handleSyncNow}
        isSyncing={isSyncing}
        onOpenClientPreview={() => setIsClientPreviewOpen(true)}
        onOpenSheetsStudio={() => setActiveTab('sheets_studio')}
        onOpenImageConverter={() => setImageConverterOpen(true)}
      />

      {/* Workspace Body */}
      <div className="flex-1 flex flex-col lg:flex-row">
        
        {/* Navigation Sidebar */}
        <Sidebar
          activeTab={activeTab}
          onTabChange={setActiveTab}
          counts={{
            rooms: data.rooms.length,
            courses: (data.courses || []).length,
            services: data.services.length,
            virtualOffices: data.virtualOffices.length,
            virtualServices: (data.virtualServices || []).length
          }}
          onOpenClientPreview={() => setIsClientPreviewOpen(true)}
        />

        {/* Dynamic View Content */}
        <main className="flex-1 p-4 lg:p-8 max-w-7xl mx-auto w-full">
          {activeTab === 'dashboard' && (
            <DashboardOverview
              data={data}
              onNavigate={setActiveTab}
              onOpenAddRoom={() => { setEditingRoom(null); setRoomModalOpen(true); }}
              onOpenAddCourse={() => { setEditingCourse(null); setCourseModalOpen(true); }}
              onOpenAddService={() => { setEditingService(null); setServiceModalOpen(true); }}
              onOpenAddPackage={() => { setEditingPackage(null); setPackageModalOpen(true); }}
              onOpenAddVirtualService={() => { setEditingVirtualService(null); setVirtualServiceModalOpen(true); }}
              onSyncNow={handleSyncNow}
              isSyncing={isSyncing}
            />
          )}

          {activeTab === 'rooms' && (
            <RoomsManager
              rooms={data.rooms}
              onOpenAddModal={() => { setEditingRoom(null); setRoomModalOpen(true); }}
              onOpenEditModal={(room) => { setEditingRoom(room); setRoomModalOpen(true); }}
              onDeleteRoom={handleDeleteRoom}
              onToggleRoomStatus={handleToggleRoomStatus}
            />
          )}

          {activeTab === 'courses' && (
            <CoursesManager
              courses={data.courses || []}
              onOpenAddModal={() => { setEditingCourse(null); setCourseModalOpen(true); }}
              onOpenEditModal={(course) => { setEditingCourse(course); setCourseModalOpen(true); }}
              onDeleteCourse={handleDeleteCourse}
              onToggleStatus={handleToggleCourseStatus}
            />
          )}

          {activeTab === 'services' && (
            <ServicesManager
              services={data.services}
              onOpenAddModal={() => { setEditingService(null); setServiceModalOpen(true); }}
              onOpenEditModal={(service) => { setEditingService(service); setServiceModalOpen(true); }}
              onDeleteService={handleDeleteService}
              onToggleStatus={handleToggleServiceStatus}
            />
          )}

          {activeTab === 'virtual_office' && (
            <VirtualOfficeManager
              packages={data.virtualOffices}
              onOpenAddModal={() => { setEditingPackage(null); setPackageModalOpen(true); }}
              onOpenEditModal={(pkg) => { setEditingPackage(pkg); setPackageModalOpen(true); }}
              onDeletePackage={handleDeletePackage}
              onTogglePopular={handleTogglePopularPackage}
            />
          )}

          {activeTab === 'virtual_services' && (
            <VirtualServicesManager
              virtualServices={data.virtualServices || []}
              onOpenAddModal={() => { setEditingVirtualService(null); setVirtualServiceModalOpen(true); }}
              onOpenEditModal={(vs) => { setEditingVirtualService(vs); setVirtualServiceModalOpen(true); }}
              onDeleteService={handleDeleteVirtualService}
              onToggleStatus={handleToggleVirtualServiceStatus}
            />
          )}

          {activeTab === 'sheets_studio' && (
            <GoogleSheetsStudio
              config={data.config}
              onUpdateConfig={(newCfg) => updateAndSaveData({ ...data, config: { ...data.config, ...newCfg } })}
              logs={data.logs}
              onSyncNow={handleSyncNow}
              isSyncing={isSyncing}
            />
          )}
        </main>

      </div>

      {/* Modals */}
      <RoomModal
        isOpen={roomModalOpen}
        onClose={() => setRoomModalOpen(false)}
        onSave={handleSaveRoom}
        initialRoom={editingRoom}
      />

      <CourseModal
        isOpen={courseModalOpen}
        onClose={() => setCourseModalOpen(false)}
        onSave={handleSaveCourse}
        initialCourse={editingCourse}
      />

      <ServiceModal
        isOpen={serviceModalOpen}
        onClose={() => setServiceModalOpen(false)}
        onSave={handleSaveService}
        initialService={editingService}
      />

      <PackageModal
        isOpen={packageModalOpen}
        onClose={() => setPackageModalOpen(false)}
        onSave={handleSavePackage}
        initialPackage={editingPackage}
      />

      <VirtualServiceModal
        isOpen={virtualServiceModalOpen}
        onClose={() => setVirtualServiceModalOpen(false)}
        onSave={handleSaveVirtualService}
        initialService={editingVirtualService}
      />

      <DeleteConfirmModal
        isOpen={deleteModal.isOpen}
        onClose={() => setDeleteModal(prev => ({ ...prev, isOpen: false }))}
        onConfirm={deleteModal.onConfirm}
        title={deleteModal.title}
        itemName={deleteModal.itemName}
      />

      <ClientPreviewModal
        data={data}
        isOpen={isClientPreviewOpen}
        onClose={() => setIsClientPreviewOpen(false)}
      />

      <ImageConverterModal
        isOpen={imageConverterOpen}
        onClose={() => setImageConverterOpen(false)}
      />

    </div>
  );
}

