import { App } from 'antd';
import useProfileStore from '../../../store/useProfileStore';
import { useAvatarPicture } from './AvatarPicture';

export function useDeleteProfile() {
  const { message } = App.useApp();
  const avatarUrl = useProfileStore((s) => s.account.avatarUrl);
  const updateAccount = useProfileStore((s) => s.updateAccount);
  const removeModalOpen = useProfileStore((s) => s.removeModalOpen);
  const closeRemoveModal = useProfileStore((s) => s.closeRemoveModal);
  const { initials, fileInputRef, openFilePicker, handleFileChange } = useAvatarPicture();

  const handleConfirmRemove = () => {
    updateAccount({ avatarUrl: null });
    closeRemoveModal();
    message.success('Profile picture removed');
  };

  const handleEditProfile = () => {
    closeRemoveModal();
    openFilePicker();
  };

  return {
    avatarUrl,
    initials,
    removeModalOpen,
    closeRemoveModal,
    handleConfirmRemove,
    handleEditProfile,
    fileInputRef,
    handleFileChange,
  };
}
