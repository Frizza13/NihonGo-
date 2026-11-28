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
import { KotobaScreen } from '@/features/kotoba/KotobaScreen';
import { KotobaDetailScreen } from '@/features/kotoba/KotobaDetailScreen';
import { BunpouScreen } from '@/features/bunpou/BunpouScreen';
import { BunpouDetailScreen } from '@/features/bunpou/BunpouDetailScreen';
import { KanjiScreen } from '@/features/kanji/KanjiScreen';
import { KanjiDetailScreen } from '@/features/kanji/KanjiDetailScreen';
import { FlashcardScreen } from '@/features/flashcard/FlashcardScreen';

export const router = createBrowserRouter([
  { path: '/', element: <BerandaScreen /> },
  { path: '/splash', element: <SplashScreen /> },
  { path: '/welcome', element: <AuthChoiceScreen /> },
  { path: '/login', element: <LoginScreen /> },
  { path: '/register', element: <RegisterScreen /> },
  { path: '/aksara', element: <AksaraScreen /> },
  { path: '/jalur', element: <JalurBelajarScreen /> },
  { path: '/kotoba', element: <KotobaScreen /> },
  { path: '/kotoba/:id', element: <KotobaDetailScreen /> },
  { path: '/bunpou', element: <BunpouScreen /> },
  { path: '/bunpou/:id', element: <BunpouDetailScreen /> },
  { path: '/kanji', element: <KanjiScreen /> },
  { path: '/kanji/:karakter', element: <KanjiDetailScreen /> },
  { path: '/flashcard', element: <FlashcardScreen /> },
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
