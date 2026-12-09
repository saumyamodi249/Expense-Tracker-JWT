import { Button } from 'antd';
import { FiLogOut } from 'react-icons/fi';
import LogoutModal from './LogoutModal';
import { useAuthStore } from '../store/useAuthStore';

interface LogoutProps {
  className?: string;
  onLogoutSuccess?: () => void;
}

export default function Logout({ className = '', onLogoutSuccess }: LogoutProps) {
  const logoutModalOpen = useAuthStore((s) => s.logoutModalOpen);
  const setLogoutModalOpen = useAuthStore((s) => s.setLogoutModalOpen);

  return (
    <>
      <Button
        type="text"
        icon={<FiLogOut size={17} className="shrink-0" />}
        onClick={() => setLogoutModalOpen(true)}
        className={`w-full flex items-center justify-start gap-3 px-4 py-2.5 h-auto rounded-[10px] text-sm font-medium border-none shadow-none focus-visible:outline-none bg-transparent text-font-secondary hover:text-red-500 hover:bg-red-500/10 cursor-pointer transition-colors duration-150 ${className}`}
      >
        Log Out
      </Button>

      <LogoutModal
        open={logoutModalOpen}
        onClose={() => setLogoutModalOpen(false)}
        onLogoutSuccess={onLogoutSuccess}
      />
    </>
  );
}
