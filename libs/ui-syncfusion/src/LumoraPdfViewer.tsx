import {
  BookmarkView,
  Inject,
  LinkAnnotation,
  Magnification,
  Navigation,
  PdfViewerComponent,
  Print,
  TextSearch,
  TextSelection,
  ThumbnailView,
  Toolbar as PdfToolbar
} from '@syncfusion/ej2-react-pdfviewer';
import { initSyncfusion } from './init';
import type { LumoraSyncfusionBaseProps } from './types';
import { MockBody, MockTitle, wrapperShellClass } from './utils';

export type LumoraPdfToolbarPreset = 'minimal' | 'standard' | 'full';

export type LumoraPdfViewerProps = LumoraSyncfusionBaseProps & {
  height?: number | string;
  width?: number | string;
  url?: string;
  serviceUrl?: string;
  enableToolbar?: boolean;
  toolbarPreset?: LumoraPdfToolbarPreset;
  onDocumentLoad?: () => void;
  onPageChange?: (pageNumber: number) => void;
};

function getToolbarItems(preset: LumoraPdfToolbarPreset): string[] {
  switch (preset) {
    case 'minimal':
      return ['OpenOption', 'PageNavigationTool', 'MagnificationTool'];
    case 'full':
      return [
        'OpenOption',
        'PageNavigationTool',
        'MagnificationTool',
        'PanTool',
        'SelectionTool',
        'SearchOption',
        'PrintOption',
        'DownloadOption',
        'UndoRedoTool',
        'AnnotationEditTool',
        'FormDesignerEditTool'
      ];
    case 'standard':
    default:
      return [
        'OpenOption',
        'PageNavigationTool',
        'MagnificationTool',
        'SelectionTool',
        'SearchOption',
        'PrintOption',
        'DownloadOption'
      ];
  }
}

function PdfFallback({ url, enableToolbar }: { url?: string; enableToolbar: boolean }) {
  return (
    <div className="e-control e-pdfviewer lu-pdf lu-pdf-fallback">
      {enableToolbar ? (
        <div className="e-pv-toolbar">
          <button type="button" className="e-btn lu-focus">Prev</button>
          <button type="button" className="e-btn lu-focus">Next</button>
          <span className="e-pv-status">PDF preview fallback</span>
        </div>
      ) : null}
      {url ? (
        <div className="e-pv-fallback-embed">
          <object className="e-pv-frame" data={url} type="application/pdf" aria-label="Lumora PDF Viewer Preview">
            <embed className="e-pv-frame" src={url} type="application/pdf" />
          </object>
          <div className="e-pv-fallback-actions">
            <a className="e-btn lu-focus" href={url} target="_blank" rel="noreferrer">
              Open PDF
            </a>
          </div>
        </div>
      ) : (
        <div className="lu-pdf-placeholder">
          <strong>PDF Viewer fallback</strong>
          <span>Provide <code>serviceUrl</code> to enable Syncfusion runtime viewer.</span>
        </div>
      )}
    </div>
  );
}

export function LumoraPdfViewer({
  className,
  title = 'LumoraPdfViewer',
  subtitle,
  style,
  id,
  variant = 'panel',
  height = '100%',
  width = '100%',
  url,
  serviceUrl,
  enableToolbar = true,
  toolbarPreset = 'standard',
  onDocumentLoad,
  onPageChange
}: LumoraPdfViewerProps) {
  initSyncfusion();

  const canUseRuntimeViewer = Boolean(serviceUrl);
  const runtimeViewerProps = {
    toolbarSettings: {
      toolbarItems: enableToolbar ? getToolbarItems(toolbarPreset) : []
    }
  } as any;

  return (
    <div id={id} style={style} className={wrapperShellClass(variant, className)}>
      <MockTitle title={title} subtitle={subtitle} />
      <MockBody>
        {canUseRuntimeViewer ? (
          <PdfViewerComponent
            {...runtimeViewerProps}
            className="e-control e-pdfviewer lu-pdf"
            id={`${id ?? 'lumora-pdf'}-viewer`}
            style={{
              height: typeof height === 'number' ? `${height}px` : height,
              width: typeof width === 'number' ? `${width}px` : width
            }}
            documentPath={url}
            serviceUrl={serviceUrl}
            enableToolbar={enableToolbar}
            documentLoad={() => onDocumentLoad?.()}
            pageChange={(args: unknown) => {
              const page = (args as { currentPageNumber?: number; pageNumber?: number }).currentPageNumber ??
                (args as { pageNumber?: number }).pageNumber;
              if (typeof page === 'number') onPageChange?.(page);
            }}
          >
            <Inject services={[PdfToolbar, Magnification, Navigation, LinkAnnotation, BookmarkView, ThumbnailView, Print, TextSelection, TextSearch]} />
          </PdfViewerComponent>
        ) : (
          <PdfFallback url={url} enableToolbar={enableToolbar} />
        )}
      </MockBody>
    </div>
  );
}
