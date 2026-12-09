import React from 'react';
import { Avatar } from 'antd';
import { LuCamera, LuPencil } from 'react-icons/lu';
import useProfileStore from '../../../store/useProfileStore';
import { useAvatarPicture } from '../hooks/AvatarPicture';

const AvatarPicture: React.FC = () => {
  const {
    fileInputRef,
    avatarUrl,
    initials,
    name,
    openFilePicker,
    handleFileChange,
  } = useAvatarPicture();
  const openRemoveModal = useProfileStore((s) => s.openRemoveModal);

  return (
    <div className="relative h-16 w-16 shrink-0">
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <Avatar
        size={64}
        src={avatarUrl || undefined}
        alt={name}
        onClick={avatarUrl ? openRemoveModal : openFilePicker}
        className="cursor-pointer border border-primary/50 bg-primary/15 text-xl font-extrabold text-primary select-none"
      >
        {initials}
      </Avatar>

      <div className="pointer-events-none absolute -bottom-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full border border-border bg-modal-bg text-primary shadow-xs">
        {avatarUrl ? <LuPencil size={11} /> : <LuCamera size={11} />}
      </div>
    </div>
  );
};

export default AvatarPicture;
