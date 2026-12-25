import { describe, it, expect } from 'vitest';

import { flushPromises, mount } from '@vue/test-utils';
import FormContent from '../FormContent.vue';

describe('FormContent', () => {
  it('renders the DevExtreme DataGrid', async() => {
    const wrapper = mount(FormContent, { attachTo: document.body });
    await flushPromises();

    expect(document.querySelector('.dx-datagrid.dx-widget, .dx-widget .dx-datagrid')).not.toBeNull();
    wrapper.unmount();
  });
});
