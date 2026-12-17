// SPDX-License-Identifier: GPL-3.0-or-later
// License: GNU GPLv3 or later. See the license file in the project root for more information.
// Copyright © 2021 - present Aleksey Hoffman. All rights reserved.

import { mount } from '@vue/test-utils';
import { reactive } from 'vue';
import { describe, expect, it, vi } from 'vitest';

const textDirection = reactive({ value: 'rtl' });

vi.mock('vue-router', () => ({
  useRoute: () => ({ meta: { layout: 'app' } }),
}));

vi.mock('@/composables/use-init', () => ({
  useInit: () => ({ init: vi.fn() }),
}));

vi.mock('@/composables/use-text-direction', async () => {
  const { computed } = await import('vue');

  return {
    useTextDirection: () => ({
      textDirection: computed(() => textDirection.value),
    }),
  };
});

vi.mock('@/layouts', () => ({
  WindowAppLayout: { template: '<main data-layout=\"app\">app</main>' },
  WindowQuickViewLayout: { template: '<main data-layout=\"quick-view\">quick-view</main>' },
}));

vi.mock('reka-ui', async () => {
  const { defineComponent, h } = await import('vue');

  return {
    ConfigProvider: defineComponent({
      props: {
        dir: {
          type: String,
          default: 'ltr',
        },
      },
      setup(props, { slots }) {
        return () => h('div', { dir: props.dir }, slots.default?.());
      },
    }),
  };
});

describe('app text direction', () => {
  it('passes the resolved direction to reka-ui ConfigProvider', async () => {
    const { default: App } = await import('@/app.vue');
    const wrapper = mount(App);

    expect(wrapper.find('[dir=\"rtl\"]').exists()).toBe(true);

    textDirection.value = 'ltr';
    await wrapper.vm.$nextTick();

    expect(wrapper.find('[dir=\"ltr\"]').exists()).toBe(true);
  });
});
