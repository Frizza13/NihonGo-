import { RouterProvider } from 'react-router-dom';
import { AppProviders } from '@/app/providers';
import { router } from '@/app/router';
import { HankoPopover } from '@/components/japanese/HankoPopover';
import { BrandKitModal } from '@/components/brand/BrandKitModal';
import { GuestMergeModal } from '@/components/auth/GuestMergeModal';
import { ToastNotification } from '@/components/ui/ToastNotification';

export function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
      <HankoPopover onNavigate={(path) => { void router.navigate(path); }} />
      <BrandKitModal />
      <GuestMergeModal />
      <ToastNotification />
    </AppProviders>
  );
}

export default App;
