import { useRef } from 'react';
import { App } from 'antd';
import { useUser } from '@clerk/react';
import useProfileStore from '../../../store/useProfileStore';
import { readOrientedImageDataUrl } from '../utils/profileCalculations';

const MAX_AVATAR_BYTES = 5 * 1024 * 1024;

export function useAvatarPicture() {
  const { message } = App.useApp();
  const { user } = useUser();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { firstName, lastName, username, avatarUrl } = useProfileStore((s) => s.account);
  const updateAccount = useProfileStore((s) => s.updateAccount);

  const initials =
    (username || '').trim().charAt(0).toUpperCase() ||
    (firstName || '').trim().charAt(0).toUpperCase() ||
    (lastName || '').trim().charAt(0).toUpperCase() ||
    'U';
  const name =
    (username || '').trim() ||
    `${firstName || ''} ${lastName || ''}`.trim() ||
    'User';

  const openFilePicker = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      message.error('Please select a valid image file.');
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      message.error('Image must be 5 MB or smaller.');
      return;
    }

    try {
      const dataUrl = await readOrientedImageDataUrl(file);
      updateAccount({ avatarUrl: dataUrl });
      if (user) {
        const uploaded = await user.setProfileImage({ file });
        if (uploaded.publicUrl) {
          updateAccount({ avatarUrl: uploaded.publicUrl });
        }
      }
      message.success('Profile picture updated');
    } catch {
      message.error('Failed to load image.');
    }
  };

  return {
    fileInputRef,
    avatarUrl,
    initials,
    name,
    openFilePicker,
    handleFileChange,
  };
}
