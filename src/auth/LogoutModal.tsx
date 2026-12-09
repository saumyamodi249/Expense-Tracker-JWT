import React from 'react';
import { Modal, Button, message } from 'antd';
import { FiLogOut } from 'react-icons/fi';
import { useAuthStore } from '../store/useAuthStore';

interface LogoutModalProps {
  open: boolean;
  onClose: () => void;
  onLogoutSuccess?: () => void;
}

export const LogoutModal: React.FC<LogoutModalProps> = ({
  open,
  onClose,
  onLogoutSuccess,
}) => {
  const signOut = useAuthStore((s) => s.signOut);

  const handleConfirm = () => {
    signOut();
    message.success('Logged out successfully');
    onClose();
    onLogoutSuccess?.();
  };

  return (
    <Modal
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      closable={false}
      width={360}
      className="theme-modal compact-modal max-w-[calc(100vw-2rem)]"
    >
      <div className="flex flex-col items-center text-center">
        <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-xl sm:rounded-2xl bg-red-500/10 text-red-500 flex items-center justify-center mb-2.5 sm:mb-3">
          <FiLogOut size={20} />
        </div>

        <h3 className="text-sm sm:text-lg font-bold text-font m-0">
          Log out of Expense-Tracker?
        </h3>
        <p className="text-[11px] sm:text-xs text-font-secondary mt-1 mb-4">
          Are you sure you want to end your current session?
        </p>

        <div className="flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-center gap-2 sm:gap-3 w-full">
          <Button
            type="primary"
            danger
            onClick={handleConfirm}
            className="sm:flex-1 h-auto py-2 sm:py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-on-brand bg-error hover:bg-error/90 active:scale-98 transition-all border-none shadow-sm"
          >
            Yes, I want to log out
          </Button>

          <Button
            type="default"
            onClick={onClose}
            className="sm:flex-1 h-auto py-2 sm:py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-font bg-background-tertiary hover:bg-border active:scale-98 transition-all border border-border shadow-sm"
          >
            No, I'm staying
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default LogoutModal;
