import { GroupSection } from './GroupSection';
import type { ApuItem, ExpandedApuData, GroupKey } from './types';

type ApuExpandedProps = {
  apu: ApuItem;
  data: ExpandedApuData;
  onChange: (next: ExpandedApuData) => void;
};

const GROUP_ORDER: GroupKey[] = ['EQ', 'MO', 'MAT', 'TR', 'SUB', 'OTH'];

export function ApuExpanded({ apu, data, onChange }: ApuExpandedProps) {
  return (
    <div className="lu-apu-expanded">
      {GROUP_ORDER.map((key) => {
        const group = data.groups[key];
        if (!group) {
          return null;
        }
        return (
          <GroupSection
            key={`${apu.id}-${key}`}
            group={group}
            onChangeGroup={(nextGroup) =>
              onChange({
                groups: {
                  ...data.groups,
                  [key]: nextGroup
                }
              })
            }
          />
        );
      })}
    </div>
  );
}
