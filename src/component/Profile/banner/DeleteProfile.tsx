import React from 'react';
import { Button, Modal } from 'antd';
import { LuPencil } from 'react-icons/lu';
import { RxCross2 } from 'react-icons/rx';
import { useDeleteProfile } from '../hooks/DeleteProfile';
import ProfilePicturePreview from './ProfilePicturePreview';

const DeleteProfile: React.FC = () => {
  const {
    avatarUrl,
    initials,
    removeModalOpen,
    closeRemoveModal,
    handleConfirmRemove,
    handleEditProfile,
    fileInputRef,
    handleFileChange,
  } = useDeleteProfile();

  if (!avatarUrl) return null;

  return (
    <>
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <Modal
        open={removeModalOpen}
        onCancel={closeRemoveModal}
        footer={null}
        centered
        closable
        closeIcon={<RxCross2 size={18} className="text-font-tertiary hover:text-font" />}
        width={400}
        className="theme-modal"
      >
        <div className="flex flex-col items-center text-center py-2">
          <div className="mb-4">
            <ProfilePicturePreview imageUrl={avatarUrl} initials={initials} />
          </div>

          <h3 className="text-base sm:text-lg font-bold text-font m-0">
            Manage profile picture
          </h3>
          <p className="text-xs text-font-secondary mt-1.5 mb-5">
           Remove your picture to go back to your initials, or edit your profile to change it.
          </p>

          <div className="grid grid-cols-2 gap-2.5 w-full">
            <Button
              type="primary"
              danger
              onClick={handleConfirmRemove}
              className="h-auto py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-on-brand bg-error hover:bg-error/90 active:scale-98 transition-all border-none shadow-sm"
            >
              Yes, remove it
            </Button>

            <Button
              type="primary"
              icon={<LuPencil size={14} />}
              onClick={handleEditProfile}
              className="h-auto py-2.5 px-4 rounded-xl text-xs sm:text-sm font-semibold text-on-brand bg-primary hover:bg-primary-hover active:scale-98 transition-all border-none shadow-sm"
            >
              Edit your profile
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};

export default DeleteProfile;
