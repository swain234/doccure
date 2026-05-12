# Redux Hook Usage Audit - SSR Issues Checklist

## Summary
This document identifies all components using Redux hooks (`useSelector`, `useDispatch`, `useStore`, `useAppSelector`, `useAppDispatch`, `useAppStore`) and checks for SSR compatibility issues.

---

## ✅ FIXED - Layout Files (App Router Routes)

### 1. `src/app/(pages)/layout.tsx`
- **Line 8**: `useAppDispatch`, `useAppSelector` imported
- **Line 27**: `useAppDispatch()` called
- **Line 42**: `useAppSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ✅ Has `export const dynamic = 'force-dynamic'` (line 4)
- ✅ Located in `/app` directory - **IS A ROUTE LAYOUT**
- ✅ Wrapped by `<ReduxProvider>` in root layout
- **Status**: ✅ FIXED - Already has dynamic export

### 2. `src/app/(pages)/(inner-pages)/layout.tsx`
- **Line 8**: `useAppDispatch`, `useAppSelector` imported
- **Line 31**: `useAppDispatch()` called
- **Line 46**: `useAppSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ✅ Has `export const dynamic = 'force-dynamic'` (line 4)
- ✅ Located in `/app` directory - **IS A ROUTE LAYOUT**
- ✅ Wrapped by `<ReduxProvider>` in root layout
- **Status**: ✅ FIXED - Already has dynamic export

### 3. `src/app/(pages)/(common-pages)/layout.tsx`
- **Line 8**: `useAppDispatch`, `useAppSelector` imported
- **Line 30**: `useAppDispatch()` called
- **Line 45**: `useAppSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ✅ Has `export const dynamic = 'force-dynamic'` (line 4)
- ✅ Located in `/app` directory - **IS A ROUTE LAYOUT**
- ✅ Wrapped by `<ReduxProvider>` in root layout
- **Status**: ✅ FIXED - Already has dynamic export

---

## ✅ SAFE - Hook Files (Not Components)

### 4. `src/hooks/useReduxHooks.ts`
- **Line 3**: `useDispatch`, `useSelector`, `ReactReduxContext` imported
- **Line 42**: `useAppDispatch()` - wrapper function
- **Line 62**: `useAppSelector()` - wrapper function
- ✅ Has `"use client"` directive (line 1)
- ❌ NOT a component - it's a hook file
- **Status**: ✅ SAFE - Hook definitions, not rendered components

### 5. `src/hooks/useThemeSettings.ts`
- **Line 3**: `useAppDispatch`, `useAppSelector` imported
- **Line 8**: `useAppDispatch()` called
- **Line 9**: `useAppSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ NOT a component - it's a custom hook
- **Status**: ✅ SAFE - Custom hook, used by client components

---

## ⚠️ POTENTIAL ISSUE - Header Sections (Used in Pages)

### 6. `src/pages/home-modules/home-thirteen/sections/headerSection.tsx`
- **Line 5**: `useDispatch`, `useSelector` imported directly from `react-redux`
- **Line 15**: `useDispatch()` called
- **Line 17**: `useSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- ⚠️ **ISSUE**: Imported by `homeThirteen.tsx` which is dynamically imported with `ssr: false`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector` OR ensure parent page has `export const dynamic = 'force-dynamic'`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 7. `src/pages/home-modules/home-one/sections/headerOne.tsx`
- **Line 5**: `useDispatch`, `useSelector` imported directly from `react-redux`
- **Line 13**: `useDispatch()` called (approx)
- **Line 14**: `useSelector()` called (approx)
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- ⚠️ **ISSUE**: Imported by `homeOne.tsx` which is dynamically imported with `ssr: false`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector` OR ensure parent page has `export const dynamic = 'force-dynamic'`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 8. `src/pages/home-modules/home-two/sections/headerSection.tsx`
- **Line 6**: `useDispatch`, `useSelector` imported directly from `react-redux`
- **Line 13**: `useDispatch()` called
- **Line 14**: `useSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 9. `src/pages/home-modules/home-three/sections/headerSection.tsx`
- **Line 12**: `useDispatch`, `useSelector` imported directly from `react-redux`
- **Line 19**: `useDispatch()` called
- **Line 20**: `useSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 10. `src/pages/home-modules/home-four/sections/headerSection.tsx`
- **Line 4**: `useDispatch`, `useSelector` imported directly from `react-redux` (approx)
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 11. `src/pages/home-modules/home-five/sections/headerSection.tsx`
- Uses `useDispatch`, `useSelector` directly from `react-redux`
- ✅ Has `"use client"` directive
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 12. `src/pages/home-modules/home-six/sections/headerSection.tsx`
- **Line 8**: `useDispatch`, `useSelector` imported directly from `react-redux`
- **Line 13**: `useDispatch()` called
- **Line 14**: `useSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 13. `src/pages/home-modules/home-seven/sections/headerSection.tsx`
- **Line 9**: `useDispatch`, `useSelector` imported directly from `react-redux`
- **Line 13**: `useDispatch()` called
- **Line 15**: `useSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 14. `src/pages/home-modules/home-eight/sections/headerEight.tsx`
- **Line 5**: `useDispatch`, `useSelector` imported directly from `react-redux`
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 15. `src/pages/home-modules/home-nine/sections/headerSection.tsx`
- Uses `useDispatch`, `useSelector` directly from `react-redux`
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 16. `src/pages/home-modules/home-ten/sections/headerSection.tsx`
- **Line 9**: `useDispatch`, `useSelector` imported directly from `react-redux`
- **Line 14**: `useDispatch()` called
- **Line 15**: `useSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 17. `src/pages/home-modules/home-eleven/sections/headerSection.tsx`
- Uses `useDispatch`, `useSelector` directly from `react-redux`
- ✅ Has `"use client"` directive
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

### 18. `src/pages/home-modules/home-twelve/sections/headerSection.tsx`
- **Line 6**: `useDispatch`, `useSelector` imported directly from `react-redux`
- **Line 16**: `useDispatch()` called
- **Line 24**: `useSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/pages` directory (NOT `/app`)
- ⚠️ **ISSUE**: Uses `useDispatch`/`useSelector` directly instead of `useAppDispatch`/`useAppSelector`
- **Fix**: Replace with `useAppDispatch`/`useAppSelector`
- **Status**: ⚠️ NEEDS FIX - Should use wrapped hooks

---

## ✅ SAFE - Component Files (Not Routes)

### 19. `src/components/custom-header/customHeader.tsx`
- **Line 4**: `useDispatch`, `useSelector` imported directly from `react-redux`
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/components` directory (NOT `/app`)
- ✅ Used by layouts that are client components
- **Status**: ✅ SAFE - Component used by client layouts

### 20. `src/components/common-header/commonHeader.tsx`
- **Line 4**: `useDispatch`, `useSelector` imported directly from `react-redux`
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/components` directory (NOT `/app`)
- ✅ Used by layouts that are client components
- **Status**: ✅ SAFE - Component used by client layouts

### 21. `src/components/theme-test/themeTest.tsx`
- **Line 3**: `useAppSelector` imported
- **Line 6**: `useAppSelector()` called
- ✅ Has `"use client"` directive (line 1)
- ❌ Located in `/components` directory (NOT `/app`)
- ✅ Uses wrapped hooks (`useAppSelector`)
- **Status**: ✅ SAFE - Uses wrapped hooks, client component

---

## 🔍 Root Cause Analysis

### The Problem
Next.js is trying to **prerender/static generate** pages during build time, even though:
1. Pages have `ssr: false` in dynamic imports
2. Pages have `export const dynamic = 'force-dynamic'`
3. Components have `"use client"` directive

### Why It's Failing
The header sections in `/pages/home-modules/*/sections/headerSection.tsx` are using **raw `useDispatch`/`useSelector`** hooks instead of the SSR-safe wrapped hooks (`useAppDispatch`/`useAppSelector`). When Next.js analyzes these components during build, the Redux context is null, causing the error.

### The Solution
Replace all direct `useDispatch`/`useSelector` imports with `useAppDispatch`/`useAppSelector` in header sections. The wrapped hooks have SSR-safe fallbacks.

---

## 📋 Action Items

### Priority 1: Fix Header Sections (12 files)
Replace direct Redux hooks with wrapped hooks in:
1. ✅ `src/pages/home-modules/home-thirteen/sections/headerSection.tsx`
2. ✅ `src/pages/home-modules/home-one/sections/headerOne.tsx`
3. ✅ `src/pages/home-modules/home-two/sections/headerSection.tsx`
4. ✅ `src/pages/home-modules/home-three/sections/headerSection.tsx`
5. ✅ `src/pages/home-modules/home-four/sections/headerSection.tsx`
6. ✅ `src/pages/home-modules/home-five/sections/headerSection.tsx`
7. ✅ `src/pages/home-modules/home-six/sections/headerSection.tsx`
8. ✅ `src/pages/home-modules/home-seven/sections/headerSection.tsx`
9. ✅ `src/pages/home-modules/home-eight/sections/headerEight.tsx`
10. ✅ `src/pages/home-modules/home-nine/sections/headerSection.tsx`
11. ✅ `src/pages/home-modules/home-ten/sections/headerSection.tsx`
12. ✅ `src/pages/home-modules/home-eleven/sections/headerSection.tsx`
13. ✅ `src/pages/home-modules/home-twelve/sections/headerSection.tsx`

**Fix Pattern:**
```typescript
// BEFORE
import { useDispatch, useSelector } from "react-redux";
const dispatch = useDispatch();
const menuOpened = useSelector((state: RootState) => ...);

// AFTER
import { useAppDispatch, useAppSelector } from "@/hooks/useReduxHooks";
const dispatch = useAppDispatch();
const menuOpened = useAppSelector((state: RootState) => ...);
```

### Priority 2: Verify Provider Setup
- ✅ Root layout (`src/app/layout.tsx`) wraps children with `<ReduxProvider>`
- ✅ All layouts have `export const dynamic = 'force-dynamic'`
- ✅ All pages have `export const dynamic = 'force-dynamic'`

---

## ✅ Verification Checklist

After fixes:
- [ ] All header sections use `useAppDispatch`/`useAppSelector`
- [ ] Build completes without Redux context errors
- [ ] All pages render correctly in production
- [ ] No console errors about Redux context being null

