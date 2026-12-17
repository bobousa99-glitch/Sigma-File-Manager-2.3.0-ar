// SPDX-License-Identifier: GPL-3.0-or-later
// License: GNU GPLv3 or later. See the license file in the project root for more information.
// Copyright © 2021 - present Aleksey Hoffman. All rights reserved.

import { describe, expect, it } from 'vitest';
import { pluralRules } from '@/localization/plural-rules';

describe('Arabic plural rules', () => {
  it.each([
    [0, 4, 0],
    [1, 4, 1],
    [2, 4, 2],
    [7, 4, 2],
    [11, 4, 3],
  ])('selects the Arabic form for %i with %i choices', (count, choicesLength, expected) => {
    expect(pluralRules.ar(count, choicesLength)).toBe(expected);
  });
});
