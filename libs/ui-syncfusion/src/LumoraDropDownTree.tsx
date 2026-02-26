import {
  DropDownTreeComponent,
  type ChangeEventArgs,
  type DdtFilteringEventArgs,
  type FieldSettingsModel
} from '@syncfusion/ej2-react-dropdowns';
import { UiIcon, getClassificationIconName } from '@lumora/ui-react';
import { useMemo, useRef, type ReactNode } from 'react';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockTitle, wrapperShellClass } from './utils';

const warnedLevelNodeIds = new Set<string>();

export type LumoraTreeNode = {
  id: string;
  parentId?: string;
  name: string;
  code?: string;
  level?: number;
  hasChildren?: boolean;
  iconCss?: string;
  mapsTo?: Array<{ system: string; code: string }>;
  tags?: string[];
};

export type LumoraDropDownTreeProps = LumoraSyncfusionBaseProps & {
  nodes: LumoraTreeNode[];
  value?: string;
  placeholder?: string;
  popupHeight?: string;
  showClearButton?: boolean;
  onChange?: (value: string | undefined, node?: LumoraTreeNode) => void;
  onOpen?: () => void;
  onClose?: () => void;
  itemTemplate?: (node: LumoraTreeNode) => ReactNode;
  headerTemplate?: ReactNode;
  footerTemplate?: ReactNode;
  allowFiltering?: boolean; // compat / optional passthrough (wrapper itself does not own search UX)
};

type TemplateLike = ReactNode | ((node?: LumoraTreeNode) => ReactNode);

function isDevRuntime() {
  const maybeProcess = (globalThis as { process?: { env?: { NODE_ENV?: string } } }).process;
  return maybeProcess?.env?.NODE_ENV !== 'production';
}

function buildDefaultTemplate(node: LumoraTreeNode) {
  const hasChildren = Boolean(node.hasChildren);
  const mappedCount = node.mapsTo?.length ?? 0;
  return (
    <span
      className={`lu-ddt-item ${hasChildren ? 'is-group' : 'is-leaf'}`}
      title={node.code ? `${node.code} ${node.name}` : node.name}
    >
      <span className="lu-ddt-item__icon" aria-hidden="true">
        <UiIcon icon={getClassificationIconName(hasChildren, false)} size="sm" />
      </span>
      <span className="lu-ddt-item__text">
        {node.code ? <span className="lu-ddt-item__code">{node.code}</span> : null}
        <span className="lu-ddt-item__name">{node.name}</span>
      </span>
      {mappedCount > 0 ? <span className="lu-ddt-item__chip">mapped</span> : null}
    </span>
  );
}

function normalizeTemplate(template?: TemplateLike) {
  if (!template) return undefined;
  if (typeof template === 'function') {
    return template as unknown as string;
  }
  return (() => template) as unknown as string;
}

export function LumoraDropDownTree({
  nodes,
  value,
  placeholder = 'Select item...',
  popupHeight = '360px',
  showClearButton = true,
  onChange,
  onOpen,
  onClose,
  itemTemplate,
  headerTemplate,
  footerTemplate,
  allowFiltering = false,
  className,
  title = 'LumoraDropDownTree',
  subtitle = 'Syncfusion DropDownTree wrapper',
  style,
  id,
  variant = 'panel'
}: LumoraDropDownTreeProps) {
  initSyncfusion();
  const ddtRef = useRef<DropDownTreeComponent | null>(null);

  const normalizedNodes = useMemo<LumoraTreeNode[]>(() => {
    const parentIds = new Set(nodes.map((node) => node.parentId).filter(Boolean) as string[]);
    return nodes.map((node) => {
      const normalizedLevel =
        typeof node.level === 'number' ? Math.max(1, Math.min(5, Math.trunc(node.level))) : node.level;

      if (
        isDevRuntime() &&
        typeof node.level === 'number' &&
        node.level > 5 &&
        !warnedLevelNodeIds.has(node.id)
      ) {
        warnedLevelNodeIds.add(node.id);
        console.warn(
          `[LumoraDropDownTree] Node "${node.id}" level=${node.level} exceeds max level 5. Clamping visual level to 5.`
        );
      }

      return {
        ...node,
        level: normalizedLevel,
        hasChildren: node.hasChildren ?? parentIds.has(node.id)
      };
    });
  }, [nodes]);

  const byId = useMemo(() => new Map(normalizedNodes.map((node) => [node.id, node])), [normalizedNodes]);

  const fields = useMemo<FieldSettingsModel>(
    () => ({
      dataSource: normalizedNodes,
      value: 'id',
      text: 'name',
      parentValue: 'parentId',
      hasChildren: 'hasChildren',
      iconCss: 'iconCss'
    }),
    [normalizedNodes]
  );

  const resolvedItemTemplate = itemTemplate ?? buildDefaultTemplate;
  const resolvedHeaderTemplate = normalizeTemplate(headerTemplate);
  const resolvedFooterTemplate = normalizeTemplate(footerTemplate);

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <div className="lu-syncfusion-body">
        <DropDownTreeComponent
          ref={ddtRef}
          id={`${id ?? 'lumora'}-ddt`}
          className="e-control e-ddt lu-ddt lu-ddt-popup lu-focus"
          fields={fields}
          value={value ? [value] : undefined}
          placeholder={placeholder}
          popupHeight={popupHeight}
          showClearButton={showClearButton}
          allowFiltering={allowFiltering}
          itemTemplate={resolvedItemTemplate as unknown as string}
          headerTemplate={resolvedHeaderTemplate}
          footerTemplate={resolvedFooterTemplate}
          change={(args: ChangeEventArgs) => {
            const rawValue = Array.isArray(args.value) ? args.value[0] : args.value;
            const nextValue = rawValue == null || rawValue === '' ? undefined : String(rawValue);
            onChange?.(nextValue, nextValue ? byId.get(nextValue) : undefined);
          }}
          open={() => {
            const popupEl = (ddtRef.current as unknown as { popupObj?: { element?: HTMLElement } })?.popupObj?.element;
            popupEl?.classList.add('lu-ddt-popup');
            onOpen?.();
          }}
          close={() => onClose?.()}
          filtering={(args: DdtFilteringEventArgs) => {
            if (!allowFiltering) {
              args.cancel = true;
            }
          }}
        />
      </div>
    </div>
  );
}
