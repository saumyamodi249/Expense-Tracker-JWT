# Expense Tracker

A personal finance & expense tracking SPA built with **React 19**, **TypeScript**, **Vite**, **Clerk Auth**, **Zustand** (per-user `localStorage` persistence), **Ant Design 6**, **Tailwind CSS v4**, and **Recharts**.

---

## Quick Start

```bash
npm install
```

Create `.env` (from `.env.example`):

```env
VITE_CLERK_PUBLISHABLE_KEY=pk_test_...
```

```bash
npm run dev      # Start dev server
npm run build    # Type-check (tsc -b) + Vite production build
npm run lint     # Run ESLint
```

---

## Table of Contents

1. [Project Structure (Folder-Wise Tree)](#1-project-structure-folder-wise-tree)
   - [Root & Core App (`src/`)](#11-root--core-app-src)
   - [Auth, Layout, Theme, Stores & Types](#12-auth-layout-theme-stores--types)
   - [Dashboard (`src/component/Dashboard/`)](#13-dashboard-srccomponentdashboard)
   - [Categories (`src/component/categories/`)](#14-categories-srccomponentcategories)
   - [Transactions (`src/component/Transactions/`)](#15-transactions-srccomponenttransactions)
   - [Profile (`src/component/profile/`)](#16-profile-srccomponentprofile)
2. [How the App Flows (Startup, Auth & Sync)](#2-how-the-app-flows-startup-auth--sync)
3. [Form-Wise Guide (Fields -> Validation -> Store)](#3-form-wise-guide-fields---validation---store)
4. [Store & `localStorage` Reference](#4-store--localstorage-reference)
5. [Who Connects With Whom (Key Wiring)](#5-who-connects-with-whom-key-wiring)

---

## 1. Project Structure (Folder-Wise Tree)

### 1.1 Root & Core App (`src/`)

```text
Expense-Tracker/
│
├── public/
│   └── money-management.png             # App icon & sidebar logo
│
├── src/
│   ├── auth/                            # Clerk SignIn, SignUp, Logout & LogoutModal
│   ├── component/                       # Main shell + 4 feature modules
│   ├── pages/                           # Clerk auth gate (Home.tsx)
│   ├── providers/                       # Ant Design theme sync provider
│   ├── route/                           # React Router routes (Path.tsx)
│   ├── store(Zustand)/                  # Global Zustand state & localStorage sync
│   ├── themeprovide/                    # Light/Dark/System + accent color system
│   ├── types/                           # Shared TypeScript interfaces
│   │
│   ├── App.tsx                          # Wraps <Home /> inside <BrowserRouter>
│   ├── index.css                        # Tailwind v4 tokens, dark mode & accent vars
│   └── main.tsx                         # Mounts <AntdConfigProvider> + <ClerkProvider> + <App />
│
├── .env                                 # Local Clerk publishable key
├── .env.example                         # Env template
├── eslint.config.js                     # ESLint config
├── index.html                           # HTML entry loading /src/main.tsx
├── package.json                         # Dependencies & scripts
├── tsconfig.json                        # Root TS references
├── tsconfig.app.json                    # App TS config
├── tsconfig.node.json                   # Vite/Node TS config
└── vite.config.ts                       # Vite + React + Tailwind plugins
```

---

### 1.2 Auth, Layout, Theme, Stores & Types

```text
src/
│
├── auth/
│   ├── Logout.tsx                       # Log Out button -> opens LogoutModal
│   ├── LogoutModal.tsx                  # Calls Clerk signOut({ sessionId })
│   ├── SignIn.tsx                       # Clerk <SignIn /> screen
│   └── SignUp.tsx                       # Clerk <SignUp /> screen
│
├── pages/
│   └── Home.tsx                         # Signed out -> SignInPage | Signed in -> Main
│
├── route/
│   └── Path.tsx                         # /, /categories, /dashboard, /transactions, /profile/:tab
│
├── providers/
│   └── AntdConfigProvider.tsx           # Reads DOM theme + Zustand accent -> AntD ConfigProvider
│
├── themeprovide/
│   ├── theme.ts                         # Theme/accent storage & AntD token builder
│   └── ThemeSwitcher.tsx                # Animated Light/Dark/System toggle button
│
├── store(Zustand)/
│   ├── useCategoryStore.ts              # Categories & Transactions CRUD + per-user sync
│   ├── useProfileStore.ts               # Account & Appearance settings + per-user sync
│   ├── useTransactionStore.ts           # Transactions search, filter & modal UI state
│   └── useDashboardStore.ts             # Dashboard Bar/Trend toggle & quick-add modal state
│
├── types/
│   ├── auth.ts                          # LogoutProps
│   ├── categorytypes.ts                 # Category, TransactionItem, DTOs
│   ├── dashboardtypes.ts                # Totals, KPI cards & chart data types
│   ├── profiletypes.ts                  # Profile tabs, currencies, account & appearance types
│   └── transactiontypes.ts              # PaymentMethod, FilterValues, table & modal props
│
└── component/
    ├── layout/
    │   ├── MainLayout.tsx               # Viewport wrapper (Sidebar + Header + <main> + Bottom)
    │   ├── Sidebar.tsx                  # Desktop left nav + Logout
    │   ├── Header.tsx                   # Global search dropdown + ThemeSwitcher + Avatar
    │   └── Bottom.tsx                   # Mobile 4-tab bottom nav
    │
    └── Main.tsx                         # Syncs Clerk userId to isolated Zustand stores
```

---

### 1.3 Dashboard (`src/component/Dashboard/`)

```text
Dashboard/
│
├── page/
│   └── DashboardPage.tsx                # Assembles Header, BalanceCard, KPI cards & Charts
│
├── header/
│   ├── DashboardHeader.tsx              # Page title & description
│   └── DashboardNav.tsx                 # Dashboard breadcrumb
│
├── banner/
│   ├── BalanceCard.tsx                  # Hero savings card + CSV export + quick-add modal
│   ├── BalanceInfo.tsx                  # Personalized greeting + net savings figure
│   ├── BalanceExport.tsx                # "Add Expense" & "Export CSV" buttons
│   └── BudgetExpensesSaving.tsx         # 3 KPI cards (Total Budget, Total Expenses, Net Savings)
│
├── charts/
│   ├── DashboardCharts.tsx              # Computes datasets & renders 4 chart/list cards
│   ├── IncomeVSExpenseCard.tsx          # Bar / Trend view toggle card
│   ├── IncomeVSExpenseChart.tsx         # Monthly budget vs expense chart
│   ├── ExpenseByCategoryCard.tsx        # Category breakdown card wrapper
│   ├── CategoryDonutChart.tsx           # Recharts Donut chart
│   ├── MonthlyOverviewCard.tsx          # Weekly spending card wrapper
│   ├── MonthlyOverviewChart.tsx         # Weekly spending chart (W1-W4)
│   └── RecentTransactionsCard.tsx       # Latest 5 transactions with link to /transactions
│
├── hooks/
│   └── useDashboardExport.ts            # Exports transactions to dashboard-expenses.csv
│
└── utils/
    ├── BudgetExpensesSaving.ts          # calculateCategoryDashboardTotals, buildStateCards
    ├── CurrencyTreading.ts              # formatCurrency, formatTrendPercent
    ├── ExpenseByCategory.ts             # buildExpenseByCategory
    ├── IncomeVSExpense.ts               # buildMonthlyCashFlow
    └── MonthlyOverview.ts               # buildWeeklySpending
```

---

### 1.4 Categories (`src/component/categories/`)

```text
categories/
│
├── page/
│   └── CategoriesPage.tsx               # Default + Custom grids, Add modal & CategorySlider
│
├── header/
│   ├── Categorydescription.tsx          # Page header & "+ Add Category" button
│   └── CategoryNav.tsx                  # Categories breadcrumb
│
├── card/
│   ├── CategorySection.tsx              # Grid container with section title & count
│   ├── CategoryCard.tsx                 # Clickable card opening CategorySlider drawer
│   ├── CategoryCardHeader.tsx           # Category icon badge & name
│   ├── CategoryCardOver.tsx             # Spent vs budget & overspent warning
│   └── CategoryProgressBar.tsx          # Ant Design progress bar
│
├── categorybutton/
│   ├── AddCategoryModal.tsx             # Create Default or Custom category modal
│   ├── IconPickerGrid.tsx               # Icon grid selector
│   └── ColorSwatchPicker.tsx            # 10-color swatch selector
│
├── slider/
│   ├── CategorySlider.tsx               # Slide-over drawer for selected category
│   ├── CategoriesSliderCard.tsx         # Summary card inside drawer
│   ├── AmoutNote.tsx                    # Quick-log expense form inside drawer
│   ├── EditBudgetLimit.tsx              # Inline monthly limit editor
│   └── CategoryTransactionList.tsx      # Category expense history + delete action
│
├── hooks/
│   ├── useCategoryCalculationAndValidator.ts  # useCategoryStats, useTotalCategoryStats
│   ├── useCategoryFilterSearch.ts       # Splits search results into Default / Custom
│   └── useCategorySlider.ts             # Drawer state & store actions
│
├── constants/
│   └── categoryConstants.tsx            # 10 colors + SELECTABLE_ICONS map
│
└── utils/
    ├── categoryCalculations.ts          # Currency, date (YYYY-MM-DD) & progress math
    └── categoryValidators.ts            # validateCategoryName, validateAmount
```

---

### 1.5 Transactions (`src/component/Transactions/`)

```text
Transactions/
│
├── page/
│   └── TransactionsPage.tsx             # Header, Navbar, Table & Add/Edit/Receipt/Delete modals
│
├── header/
│   ├── TransactionHeader.tsx            # Page title & description
│   └── TransactionNav.tsx               # Transactions breadcrumb
│
├── toolbar/
│   ├── TransactionNavbar.tsx            # Search, Filter toggle, Add button & FilterBar
│   ├── TransactionSearch.tsx            # Search input
│   ├── TransactionFilter.tsx            # Filter bar toggle button + badge count
│   └── TransactionButton.tsx            # "+ Add Transaction" button
│
├── filter/
│   ├── TransactionFilterBar.tsx         # Filter bar container
│   ├── CategoryFilterSelect.tsx         # Category dropdown
│   ├── MethodFilterSelect.tsx           # Payment method dropdown
│   ├── DateRangeFilter.tsx              # Date range picker
│   └── ClearFiltersButton.tsx           # Reset all filters button
│
├── table/
│   ├── cells/
│   │   ├── AmountCell.tsx               # Formatted expense amount
│   │   ├── CategoryCell.tsx             # Category pill from useCategoryStore
│   │   ├── DateCell.tsx                 # Normalized YYYY-MM-DD date
│   │   ├── MethodCell.tsx               # Payment method badge
│   │   ├── RowActionsCell.tsx           # View / Edit / Delete action buttons
│   │   ├── TimeCell.tsx                 # Timestamp cell
│   │   └── TitleCell.tsx                # Title + optional notes preview
│   │
│   ├── TransactionEmptyState.tsx        # Empty state UI
│   ├── TransactionRow.tsx               # Row click handler -> opens receipt modal
│   ├── TransactionsTable.tsx            # Search/filter + pagination (6/page) + AntD Table
│   └── TransactionsTableHeader.tsx      # Column definitions (getTransactionTableColumns)
│
├── pagination/
│   ├── TransactionsPagination.tsx       # Pagination wrapper
│   ├── PaginationNumberOfPages.tsx      # "Showing X-Y of Z" text
│   └── PaginationNextOrPrev.tsx         # Previous / Next page controls
│
└── modals/
    ├── form/
    │   ├── TitleField.tsx               # Expense title input
    │   ├── AmountStatusRow.tsx          # Numeric amount input with currency prefix
    │   ├── CategoryDateRow.tsx          # Category select + DatePicker + PaymentMethodField
    │   ├── PaymentMethodField.tsx       # Card / Wallet / Bank Transfer / Cash select
    │   ├── NotesTextarea.tsx            # Optional notes textarea
    │   └── TransactionFormActions.tsx   # Cancel & Save buttons
    │
    ├── TransactionFormModal.tsx         # Add / Edit transaction modal
    ├── TransactionReceiptModal.tsx      # Receipt preview modal (with Edit button)
    └── DeleteTransactionModal.tsx       # Delete confirmation modal
```

---

### 1.6 Profile (`src/component/profile/`)

```text
profile/
│
├── Account/
│   ├── Personalinformation/
│   │   ├── Personalinformation.tsx      # Card wrapper
│   │   ├── PersonalInformationHeader.tsx# Section title
│   │   └── PersonalInformationForm.tsx  # First/Last name, Email, Age & DOB (auto-age)
│   │
│   ├── Profilecompleteness/
│   │   ├── ProfileCompleteness.tsx      # Completion card wrapper
│   │   ├── ProfileHeader.tsx            # Dynamic next-step status text
│   │   ├── ProfileProgressChart.tsx     # Recharts circular completion ring
│   │   └── ProfileCompletionList.tsx    # 5-item checklist (20% each)
│   │
│   ├── Regionalcurrency/
│   │   ├── RegionalPreferences.tsx      # Card wrapper
│   │   ├── RegionalPreferencesHeader.tsx# Section title
│   │   └── CurrencyTimezoneSelect.tsx   # Currency (USD/INR/EUR/GBP) & Timezone selects
│   │
│   └── Account.tsx                      # Account tab layout
│
├── Appearance/
│   ├── ThemePreferences/
│   │   ├── ThemePreferences.tsx         # Card wrapper
│   │   ├── ThemePreferencesHeader.tsx   # Section title
│   │   └── ThemeSelector.tsx            # Light / Dark / System selector cards
│   │
│   ├── AccentColor/
│   │   ├── AccentColor.tsx              # Card wrapper
│   │   ├── AccentColorHeader.tsx        # Section title
│   │   ├── AccentColorPalette.tsx       # 10 preset color swatches
│   │   └── CustomColorPicker.tsx        # Custom hex color picker
│   │
│   ├── DashboardPreview/
│   │   └── DashboardPreview.tsx         # Live theme, accent & currency preview card
│   │
│   └── Appearance.tsx                   # Appearance tab layout
│
├── banner/
│   ├── AvatarPicture.tsx                # Avatar image & upload trigger
│   ├── BannerCard.tsx                   # Top profile card combining banner components
│   ├── DeleteProfile.tsx                # Remove avatar confirmation modal
│   ├── Identification.tsx               # Name & email display
│   ├── ProfileTabs.tsx                  # Account / Appearance tab switcher
│   └── Verification.tsx                 # Profile completion badge
│
├── header/
│   ├── ProfileDescription.tsx           # Page title, breadcrumb & Logout button
│   └── ProfileNav.tsx                   # Profile breadcrumb
│
├── hooks/
│   ├── AvatarPicture.ts                 # Image validation (<= 5 MB) & EXIF orientation
│   ├── DashboardPreview.ts              # Live stats & recent 3 items for preview
│   ├── DeleteProfile.ts                 # Avatar removal handler
│   ├── Identification.ts                # Reads account identity fields
│   ├── ProfileTabs.ts                   # Syncs tabs with /profile/:tab URL
│   └── Verification.ts                  # Computes verification status
│
├── page/
│   └── ProfilePage.tsx                  # /profile/:tab, currency conversion & theme/accent updates
│
└── utils/
    ├── Currency.ts                      # INR-based static exchange rates & convertCurrency
    └── profileCalculations.ts           # Options, formatNameCase, completeness & image helper
```

---

## 2. How the App Flows (Startup, Auth & Sync)

```mermaid
flowchart TD
    A["index.html -> src/main.tsx"] --> B["AntdConfigProvider + ClerkProvider"]
    B --> C["src/App.tsx (BrowserRouter)"]
    C --> D{"src/pages/Home.tsx<br/>Clerk useAuth()"}

    D -- "Signed Out" --> E["src/auth/SignIn.tsx"]
    D -- "Signed In" --> F["src/component/Main.tsx"]

    F --> H["syncCategoryUser(user.id)"]
    F --> I["syncProfileUser(clerkUser)"]
    F --> J["MainLayout + Path.tsx"]

    J --> K["/categories (Default)"]
    J --> L["/dashboard"]
    J --> M["/transactions"]
    J --> N["/profile/:tab"]
```

1. **Auth & Multi-User Isolation:** Clerk assigns each signed-in account a unique `user.id`. `Main.tsx` passes this ID to `syncCategoryUser(user.id)` and `syncProfileUser(...)`, isolating each user's `localStorage` under `..._<userId>` keys.
2. **Refresh Persistence (`F5`):** Clerk restores the active session automatically, and `syncCategoryUser` / `syncProfileUser` call `.persist.rehydrate()` to reload saved categories, transactions, and profile settings back into Zustand.
3. **Single Source of Truth:** `useCategoryStore` owns both `categories` and `transactions`. Adding, editing, or deleting an expense from **Categories**, **Dashboard**, or **Transactions** recalculates category `spent` totals and updates every view immediately.

---

## 3. Form-Wise Guide (Fields -> Validation -> Store)

| Form / Modal | File | Fields | Action / Target |
| :--- | :--- | :--- | :--- |
| **Add Category Modal** | `AddCategoryModal.tsx` | Default/Custom tab, Name, Monthly Limit, Initial Spent, Icon, Color | Validates with `categoryValidators.ts` -> `useCategoryStore.addCategory()` |
| **Quick Log Expense** | `AmoutNote.tsx` (in `CategorySlider`) | Amount (`> 0`), Title, Notes | Validates amount -> `useCategoryStore.logTransaction()` |
| **Edit Budget Limit** | `EditBudgetLimit.tsx` (in `CategorySlider`) | Monthly Limit | Validates amount -> `useCategoryStore.updateLimit()` |
| **Add / Edit Transaction** | `TransactionFormModal.tsx` | Title, Amount, Category, Payment Method, Date, Notes | `logTransaction()` or `updateTransaction()` in `useCategoryStore` |
| **Transaction Search & Filter** | `TransactionNavbar.tsx` + `TransactionFilterBar.tsx` | Search text, Category, Method, Date Range | Updates `useTransactionStore` -> filters `TransactionsTable.tsx` |
| **Personal Info & Regional** | `PersonalInformationForm.tsx` + `CurrencyTimezoneSelect.tsx` | First/Last name, Email, Age, DOB, Currency, Timezone | `useProfileStore.updateAccount()` + `convertAllAmounts()` on currency change |
| **Appearance & Avatar** | `ThemeSelector`, `AccentColorPalette`, `CustomColorPicker`, `AvatarPicture` | Theme, Preset/Custom Hex Accent, Avatar (`<= 5 MB`) | `useProfileStore.updateAppearance()`, `theme.ts`, `updateAccount({ avatarUrl })` |

---

## 4. Store & `localStorage` Reference

| Store File | What It Holds | Persisted? | `localStorage` Key |
| :--- | :--- | :--- | :--- |
| `useCategoryStore.ts` | `categories`, `transactions` + drawer/modal/search UI helpers | Yes | `expense_tracker_categories_store_<userId>` |
| `useProfileStore.ts` | `account`, `appearance` + avatar delete modal flag (v2 migration) | Yes | `expense-tracker-profile-settings-<userId>` |
| `useTransactionStore.ts` | `search`, `filters`, `formOpen`, `editingTx`, `receiptTx`, `deletingTx` | No | — |
| `useDashboardStore.ts` | `incomeExpenseView` (`bar`/`trend`), `isTransactionModalOpen` | No | — |

**Other `localStorage` keys:** `hexacoder-theme` (`light` / `dark` / `system`), `hexacoder-accent` (preset ID or hex).

---

## 5. Who Connects With Whom (Key Wiring)

- **Auth -> Data Isolation:** `Home.tsx` -> `Main.tsx` -> `syncCategoryUser(user.id)` & `syncProfileUser(clerkUser)`.
- **Navigation Shell:** `MainLayout.tsx` renders `Sidebar.tsx` (desktop), `Header.tsx` (global search across pages/categories/transactions + `ThemeSwitcher` + Avatar), `Bottom.tsx` (mobile), and `<Path />`.
- **Expense Sync:** `AmoutNote.tsx`, `BalanceCard.tsx`, and `TransactionFormModal.tsx` all write to `useCategoryStore`, which feeds `CategoriesPage.tsx`, `DashboardPage.tsx`, `TransactionsPage.tsx`, `Header.tsx`, and `DashboardPreview.tsx`.
- **Currency Switch:** `CurrencyTimezoneSelect.tsx` -> `ProfilePage.tsx` -> `useCategoryStore.convertAllAmounts()` (via `Currency.ts`) -> updates all amounts formatted by `CurrencyTreading.ts`, `categoryCalculations.ts`, and `profileCalculations.ts`.
- **Theme Switch:** `ThemeSwitcher.tsx` / `Appearance.tsx` -> `theme.ts` (`<html>` attributes) -> `AntdConfigProvider.tsx` (`MutationObserver` + `ConfigProvider`) & `src/index.css`.
