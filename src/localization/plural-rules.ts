// SPDX-License-Identifier: GPL-3.0-or-later
// License: GNU GPLv3 or later. See the license file in the project root for more information.
// Copyright © 2021 - present Aleksey Hoffman. All rights reserved.

function ru(choice: number, choicesLength: number) {
  if (choice === 0) {
    return 0;
  }

  const teen = choice > 10 && choice < 20;
  const endsWithOne = choice % 10 === 1;

  if (!teen && endsWithOne) {
    return 1;
  }

  if (!teen && choice % 10 >= 2 && choice % 10 <= 4) {
    return 2;
  }

  return choicesLength < 4 ? 2 : 3;
}

function sl(choice: number, choicesLength: number) {
  if (choice === 0) {
    return 0;
  }

  const teen = choice > 10 && choice < 20;
  const endsWithOne = choice % 10 === 1;

  if (!teen && endsWithOne) {
    return 1;
  }

  if (!teen && choice % 10 >= 2 && choice % 10 <= 4) {
    return 2;
  }

  return choicesLength < 4 ? 2 : 3;
}

function ar(choice: number, choicesLength: number) {
  if (choice === 0) {
    return 0;
  }

  if (choice === 1) {
    return 1;
  }

  if (choice === 2 && choicesLength > 2) {
    return 2;
  }

  if (choicesLength <= 3) {
    return choicesLength - 1;
  }

  const remainder = choice % 100;
  return remainder >= 3 && remainder <= 10 ? 2 : 3;
}

export const pluralRules = {
  ar,
  ru,
  sl,
};
