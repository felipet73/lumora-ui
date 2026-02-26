import {
  DocumentEditorContainerComponent,
  Inject,
  Toolbar as DocumentEditorToolbar
} from '@syncfusion/ej2-react-documenteditor';
import { useEffect, useMemo, useRef } from 'react';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockBody, MockTitle, wrapperShellClass } from './utils';

export type LumoraDocumentEditorApi = {
  open: (sfdt: object | string) => void;
  saveAsBlob: (format: 'Docx' | 'Sfdt' | 'Txt' | 'Html') => Promise<Blob | null>;
  print: () => void;
  getContent: () => string | object | null;
};

export type LumoraDocumentEditorProps = LumoraSyncfusionBaseProps & {
  height?: number | string;
  width?: number | string;
  readOnly?: boolean;
  enableToolbar?: boolean;
  enableTrackChanges?: boolean;
  documentName?: string;
  sfdt?: object | string;
  serviceUrl?: string;
  onCreated?: (api: LumoraDocumentEditorApi) => void;
  onChange?: (payload: { sfdt?: unknown; event?: unknown }) => void;
};

function toSfdtString(value: object | string): string {
  return typeof value === 'string' ? value : JSON.stringify(value);
}

function createApi(instanceRef: React.MutableRefObject<any>): LumoraDocumentEditorApi {
  return {
    open: (sfdt) => {
      const instance = instanceRef.current;
      const editor = instance?.documentEditor ?? instance;
      if (!editor?.open) return;
      editor.open(toSfdtString(sfdt));
    },
    saveAsBlob: async (format) => {
      const instance = instanceRef.current;
      const editor = instance?.documentEditor ?? instance;
      if (!editor?.saveAsBlob) return null;
      const syncfusionFormat = format.toLowerCase();
      return (await editor.saveAsBlob(syncfusionFormat)) as Blob;
    },
    print: () => {
      const instance = instanceRef.current;
      const editor = instance?.documentEditor ?? instance;
      editor?.print?.();
    },
    getContent: () => {
      const instance = instanceRef.current;
      const editor = instance?.documentEditor ?? instance;
      if (editor?.serialize) {
        return editor.serialize();
      }
      return null;
    }
  };
}

export function LumoraDocumentEditor({
  className,
  title = 'LumoraDocumentEditor',
  subtitle,
  style,
  id,
  variant = 'panel',
  height = '100%',
  width = '100%',
  readOnly = false,
  enableToolbar = true,
  enableTrackChanges = false,
  documentName = 'document',
  sfdt,
  serviceUrl,
  onCreated,
  onChange
}: LumoraDocumentEditorProps) {
  initSyncfusion();

  const containerRef = useRef<any>(null);
  const lastSfdtRef = useRef<string | null>(null);
  const api = useMemo(() => createApi(containerRef), []);

  useEffect(() => {
    const instance = containerRef.current;
    const editor = instance?.documentEditor ?? instance;
    if (!editor) return;
    editor.isReadOnly = readOnly;
    if (enableTrackChanges && typeof editor.enableTrackChanges === 'boolean') {
      editor.enableTrackChanges = true;
    }
  }, [readOnly, enableTrackChanges]);

  useEffect(() => {
    if (sfdt == null) return;
    const serialized = toSfdtString(sfdt);
    if (serialized === lastSfdtRef.current) return;
    lastSfdtRef.current = serialized;
    const instance = containerRef.current;
    const editor = instance?.documentEditor ?? instance;
    if (editor?.open) {
      editor.open(serialized);
    }
  }, [sfdt]);

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        <DocumentEditorContainerComponent
          ref={containerRef}
          className="e-control e-documenteditor lu-doc"
          width={String(width)}
          height={String(height)}
          enableToolbar={enableToolbar}
          serviceUrl={serviceUrl}
          created={() => {
            const instance = containerRef.current;
            const editor = instance?.documentEditor ?? instance;
            if (editor) {
              editor.isReadOnly = readOnly;
              if (enableTrackChanges && typeof editor.enableTrackChanges === 'boolean') {
                editor.enableTrackChanges = true;
              }
              if (sfdt != null && editor.open) {
                const serialized = toSfdtString(sfdt);
                lastSfdtRef.current = serialized;
                editor.open(serialized);
              }
            }
            onCreated?.(api);
          }}
          contentChange={(event: unknown) => {
            onChange?.({
              sfdt: api.getContent(),
              event
            });
          }}
          documentChange={(event: unknown) => {
            onChange?.({ sfdt: api.getContent(), event });
          }}
          enableTrackChanges={enableTrackChanges as unknown as boolean}
          enableComment={true}
        >
          <Inject services={[DocumentEditorToolbar]} />
        </DocumentEditorContainerComponent>
      </MockBody>
    </div>
  );
}

