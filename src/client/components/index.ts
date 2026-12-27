import { schemaViewerStyles } from './SchemaViewer.tsx'
import { serverIconStyles } from './ServerIcon.tsx'

export { ServerIcon, type ServerIconProps } from './ServerIcon.tsx'
export { SchemaViewer, type SchemaViewerProps } from './SchemaViewer.tsx'

export const DOMAIN_COMPONENT_STYLES = [
  serverIconStyles,
  schemaViewerStyles,
].join('\n')
