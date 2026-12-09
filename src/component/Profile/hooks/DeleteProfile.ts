import { App } from 'antd';
import { useUser } from '@clerk/react';
import useProfileStore from '../../../store/useProfileStore';
import { useAvatarPicture } from './AvatarPicture';

export function useDeleteProfile() {
  const { message } = App.useApp();
  const { user } = useUser();
  const avatarUrl = useProfileStore((s) => s.account.avatarUrl);
  const updateAccount = useProfileStore((s) => s.updateAccount);
  const removeModalOpen = useProfileStore((s) => s.removeModalOpen);
  const closeRemoveModal = useProfileStore((s) => s.closeRemoveModal);
  const { initials, fileInputRef, openFilePicker, handleFileChange } = useAvatarPicture();

  const handleConfirmRemove = () => {
    updateAccount({ avatarUrl: null });
    void user?.setProfileImage({ file: null }).catch(() => {});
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
