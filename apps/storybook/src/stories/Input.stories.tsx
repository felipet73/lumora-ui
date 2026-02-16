import { Input, SearchInput } from '@lumora/ui-react';

export function InputStories() {
  return (
    <>
      <Input label="Name" placeholder="Lumora" />
      <SearchInput placeholder="Search explorer" />
    </>
  );
}