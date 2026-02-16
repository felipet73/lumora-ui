import { Tabs } from '@lumora/ui-react';

const items = [
  { id: 'files', label: 'Files', content: <p>Files panel content</p> },
  { id: 'settings', label: 'Settings', content: <p>Settings content</p> }
];

export function TabsStories() {
  return <Tabs items={items} />;
}