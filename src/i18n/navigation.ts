/**
 * Locale-aware navigation utilities.
 * Use these instead of next/link and next/navigation in public locale-aware pages.
 * In /app/* (private area), use next/link and next/navigation directly.
 */

import { createNavigation } from 'next-intl/navigation';
import { routing } from './routing';

export const { Link, redirect, usePathname, useRouter, getPathname } =
  createNavigation(routing);
