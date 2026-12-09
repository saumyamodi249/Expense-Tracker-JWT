import React from 'react';
import { Avatar } from 'antd';
import { FiArrowRight, FiCamera } from 'react-icons/fi';
import type { ProfilePicturePreviewProps } from '../../../types/profiletypes';

const ProfilePicturePreview: React.FC<ProfilePicturePreviewProps> = ({
  imageUrl,
  initials,
}) => (
  <div className="flex items-center justify-center gap-3">
    <Avatar
      size={56}
      src={imageUrl || undefined}
      alt="Current profile picture"
      icon={!imageUrl ? <FiCamera size={20} /> : undefined}
      className="border border-border bg-background text-font/60 shrink-0"
    />

    <FiArrowRight className="text-font/40 shrink-0" size={16} />

    <Avatar
      size={56}
      className="border border-primary/50 bg-primary/15 text-lg font-bold text-primary select-none shrink-0"
    >
      {initials}
    </Avatar>
  </div>
);

export default ProfilePicturePreview;
