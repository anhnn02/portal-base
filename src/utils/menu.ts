import type { MenuEntry, MenuParent } from '@/constants/menu';

export const isMenuParent = (entry: MenuEntry): entry is MenuParent => 'children' in entry;
