import React from 'react';
import AvatarPicture from './AvatarPicture';
import DeleteProfile from './DeleteProfile';
import Identification from './Identification';
import ProfileTabs from './ProfileTabs';

const BannerCard: React.FC = () => (
  <div className="relative overflow-hidden rounded-2xl border border-border bg-modal-bg p-4 sm:p-6">
    <div className="pointer-events-none absolute -left-24 -top-24 z-0 h-72 w-72 rounded-full bg-primary/15 blur-3xl" />
    <div className="relative z-10 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div className="flex items-center gap-3 sm:gap-4 min-w-0 flex-1">
        <AvatarPicture />
        <Identification />
      </div>

      <div className="self-start sm:self-center shrink-0">
        <ProfileTabs />
      </div>
    </div>

    <DeleteProfile />
  </div>
);

export default BannerCard;
