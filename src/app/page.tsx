import { Dashboard } from '@/components/Dashboard';
import { PWAInstallPrompt } from '@/components/PWAInstallPrompt';

export default function Home() {
  return (
    <>
      <Dashboard />
      <PWAInstallPrompt />
    </>
  );
}
