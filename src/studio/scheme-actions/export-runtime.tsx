import { createRoot } from 'react-dom/client'
import type { ComponentProps } from 'react'
import { ExportGallery } from './export-gallery'

const props: ComponentProps<typeof ExportGallery> = JSON.parse(
  document.getElementById('uiux-export-data')!.textContent!,
)
createRoot(document.getElementById('uiux-export-root')!).render(
  <ExportGallery {...props} />,
)
