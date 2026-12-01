// Attach a deterministic source identifier before the automatic JSX transform.
export default function cmsJsx({ types: t }) {
  return {
    name: 'orsen-cms-elements',
    visitor: {
      Program(program, state) {
        const filename = state.filename?.replaceAll('\\', '/').split('/src/').at(-1);
        if (!filename || !/^(?:design\/|components\/|App\.tsx$)/.test(filename)) return;
        const file = filename.split('/').at(-1).replace(/\.[^.]+$/, '');
        const counters = new Map();
        program.traverse({
          JSXOpeningElement(path) {
            const { name, attributes } = path.node;
            if (!t.isJSXIdentifier(name) || name.name === 'Fragment') return;
            const label = attributes.find(attribute =>
              t.isJSXAttribute(attribute) && ['data-node-label', 'id'].includes(attribute.name.name) &&
              t.isStringLiteral(attribute.value));
            const labelText = label?.value.value;
            const semantic = (labelText || name.name).toLowerCase().replace(/[^a-z0-9]+/g, '-').slice(0, 62);
            const prefix = `${file}.${semantic}`;
            const index = counters.get(prefix) ?? 0;
            counters.set(prefix, index + 1);
            attributes.push(t.jsxAttribute(t.jsxIdentifier('data-cms-source'), t.stringLiteral(index ? `${prefix}.${index}` : prefix)));
          },
        });
      },
    },
  };
}
