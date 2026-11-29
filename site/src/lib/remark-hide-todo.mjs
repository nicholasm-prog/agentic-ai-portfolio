// Hides unfinished parts of the project write-ups on the website.
// Any paragraph or list item that starts with "TODO" is left out, and a
// heading whose section ends up empty is left out too. The TODOs stay in the
// source files as reminders; visitors never see them.
import { toString } from 'mdast-util-to-string';

const isTodo = (node) => /^\s*TODO\b/.test(toString(node));

export default function remarkHideTodo() {
  return (tree) => {
    const prune = (parent) => {
      if (!parent.children) return;
      parent.children = parent.children.filter((child) => {
        if ((child.type === 'listItem' || child.type === 'paragraph') && isTodo(child)) return false;
        prune(child);
        if (child.type === 'list' && child.children.length === 0) return false;
        return true;
      });
    };
    prune(tree);

    // Drop headings with nothing under them before the next heading of the same or higher level.
    const kids = tree.children;
    tree.children = kids.filter((node, i) => {
      if (node.type !== 'heading') return true;
      for (let j = i + 1; j < kids.length; j++) {
        const next = kids[j];
        if (next.type === 'heading' && next.depth <= node.depth) return false;
        if (next.type !== 'heading') return true;
      }
      return false;
    });
  };
}
