import type { Category, TransactionItem } from '../types/categorytypes';
import type {
  AccountSettings,
  AppearanceSettings,
  ProfileTabKey,
} from '../types/profiletypes';
import { useCategoryStore } from './useCategoryStore';
import { useProfileStore } from './useProfileStore';

type ClerkUser = {
  unsafeMetadata: Record<string, unknown>;
  update: (p: { unsafeMetadata: Record<string, unknown> }) => Promise<unknown>;
  reload: () => Promise<unknown>;
};

interface Snapshot {
  categories?: Category[];
  transactions?: TransactionItem[];
  profile?: {
    account?: Omit<AccountSettings, 'avatarUrl'>;
    appearance?: AppearanceSettings;
    activeTab?: ProfileTabKey;
  };
  updatedAt?: number;
}

export function initClerkSync(user: ClerkUser): () => void {
  let applying = false;
  let lastAt = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;

  const apply = (snap: Snapshot) => {
    applying = true;
    try {
      lastAt = snap.updatedAt ?? Date.now();
      useCategoryStore.setState({
        categories: snap.categories ?? [],
        transactions: snap.transactions ?? [],
      });
      if (snap.profile) {
        const curr = useProfileStore.getState();
        const appearance = snap.profile.appearance ?? curr.appearance;
        useProfileStore.setState({
          account: snap.profile.account
            ? { ...curr.account, ...snap.profile.account, avatarUrl: curr.account.avatarUrl }
            : curr.account,
          appearance,
          activeTab: snap.profile.activeTab ?? curr.activeTab,
        });
      }
    } finally {
      applying = false;
    }
  };

  const push = () => {
    if (applying) return;
    const { categories, transactions } = useCategoryStore.getState();
    const { account, appearance, activeTab } = useProfileStore.getState();
    const safeAccount = { ...account };
    delete safeAccount.avatarUrl;
    lastAt = Date.now();

    void user
      .update({
        unsafeMetadata: {
          ...user.unsafeMetadata,
          expenseTracker: {
            categories,
            transactions,
            profile: { account: safeAccount, appearance, activeTab },
            updatedAt: lastAt,
          },
        },
      })
      .catch(() => {});
  };

  const pullOrPush = () => {
    const snap = user.unsafeMetadata?.expenseTracker as Snapshot | undefined;
    if (snap?.categories || snap?.transactions) {
      if ((snap.updatedAt ?? 0) >= lastAt) apply(snap);
    } else if (useCategoryStore.getState().categories.length > 0) {
      push();
    }
  };

  const schedulePush = () => {
    if (applying) return;
    clearTimeout(timer);
    timer = setTimeout(push, 500);
  };

  pullOrPush();

  const unsubCat = useCategoryStore.subscribe((s, prev) => {
    if (s.categories !== prev.categories || s.transactions !== prev.transactions) {
      schedulePush();
    }
  });
  const unsubProf = useProfileStore.subscribe((s, prev) => {
    if (s.account !== prev.account || s.appearance !== prev.appearance || s.activeTab !== prev.activeTab) {
      schedulePush();
    }
  });
  const onResume = () => {
    if (document.visibilityState === 'visible') {
      void user.reload().then(pullOrPush).catch(() => {});
    }
  };

  window.addEventListener('focus', onResume);
  document.addEventListener('visibilitychange', onResume);

  return () => {
    clearTimeout(timer);
    unsubCat();
    unsubProf();
    window.removeEventListener('focus', onResume);
    document.removeEventListener('visibilitychange', onResume);
  };
}
