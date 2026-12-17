// SPDX-License-Identifier: GPL-3.0-or-later
// License: GNU GPLv3 or later. See the license file in the project root for more information.
// Copyright © 2021 - present Aleksey Hoffman. All rights reserved.

import { afterEach, describe, expect, it } from 'vitest';
import { i18n } from '@/localization';

const originalLocale = i18n.global.locale.value;

afterEach(() => {
  i18n.global.locale.value = originalLocale;
});

describe('Arabic localization', () => {
  it('renders Arabic translations for the selected locale', () => {
    i18n.global.locale.value = 'ar';

    expect(i18n.global.t('settingsCategories.navigation')).toBe('التنقل');
    expect(i18n.global.t('settings.general.windowScaling')).toBe('تحجيم النافذة');
    expect(i18n.global.fallbackLocale.value).toBe('en');
  });
});
