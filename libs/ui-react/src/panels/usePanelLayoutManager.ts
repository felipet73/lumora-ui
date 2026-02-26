import { useContext } from 'react';
import { PanelStackContext } from './PanelStackContext';

export function usePanelLayoutManager() {
  const context = useContext(PanelStackContext);
  return {
    exportLayout: context?.exportLayout,
    applyLayout: context?.applyLayout,
    savePreset: context?.savePreset,
    loadPreset: context?.loadPreset,
    listPresets: context?.listPresets,
    deletePreset: context?.deletePreset
  };
}
