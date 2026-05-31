/**
 * swite-plugin-vue
 * Vue 3 SFC support for the Swite build tool.
 * Status: in development — v0.1.0 stub
 */
export function vuePlugin(opts = {}) {
  return {
    name: 'swite-plugin-vue',
    transform(code, id) {
      if (!id.endsWith('.vue')) return null;
      // TODO: compile .vue SFCs via @vue/compiler-sfc
      return null;
    },
  };
}
