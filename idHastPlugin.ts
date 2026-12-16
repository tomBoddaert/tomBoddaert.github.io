import * as path from 'node:path';
import * as url from 'node:url';
import { defineHastPlugin } from 'satteri';

const plugin = defineHastPlugin({
  name: 'id-mdast-plugin',
  element: {
    filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    visit(node, ctx) {
      const p = url.fileURLToPath(ctx.fileURL!.href);
      const slug = path.basename(p, path.extname(p));
      ctx.setProperty(node, 'id', slug + '-' + node.properties.id);
    },
  },
});
export default plugin;
