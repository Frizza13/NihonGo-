import { createBrowserRouter, Navigate } from 'react-router-dom';
import { SplashScreen } from '@/features/auth/SplashScreen';
import { AuthChoiceScreen } from '@/features/auth/AuthChoiceScreen';
import { LoginScreen } from '@/features/auth/LoginScreen';
import { RegisterScreen } from '@/features/auth/RegisterScreen';
import { BerandaScreen } from '@/features/home/BerandaScreen';
import { KoleksiScreen } from '@/features/collection/KoleksiScreen';
import { DetailMateriScreen } from '@/features/collection/DetailMateriScreen';
import { FavoritScreen } from '@/features/favorites/FavoritScreen';
import { BelajarScreen } from '@/features/study/BelajarScreen';
import { SelesaiScreen } from '@/features/study/SelesaiScreen';
import { PencarianScreen } from '@/features/search/PencarianScreen';
import { TentangScreen } from '@/features/profile/TentangScreen';
import { AkunScreen } from '@/features/profile/AkunScreen';
import { AksaraScreen } from '@/features/aksara/AksaraScreen';
import { JalurBelajarScreen } from '@/features/path/JalurBelajarScreen';

export const router = createBrowserRouter([
  { path: '/', element: <BerandaScreen /> },
  { path: '/splash', element: <SplashScreen /> },
  { path: '/welcome', element: <AuthChoiceScreen /> },
  { path: '/login', element: <LoginScreen /> },
  { path: '/register', element: <RegisterScreen /> },
  { path: '/aksara', element: <AksaraScreen /> },
  { path: '/jalur', element: <JalurBelajarScreen /> },
  { path: '/koleksi', element: <KoleksiScreen /> },
  { path: '/favorit', element: <FavoritScreen /> },
  { path: '/materi/:id', element: <DetailMateriScreen /> },
  { path: '/belajar/:id', element: <BelajarScreen /> },
  { path: '/pencarian', element: <PencarianScreen /> },
  { path: '/selesai', element: <SelesaiScreen /> },
  { path: '/selesai/:id', element: <SelesaiScreen /> },
  { path: '/tentang', element: <TentangScreen /> },
  { path: '/akun', element: <AkunScreen /> },
  { path: '*', element: <Navigate to="/" replace /> },
]);
