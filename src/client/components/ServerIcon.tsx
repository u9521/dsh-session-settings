import { useEffect, useState, type CSSProperties } from 'react'
import type {
  GlobalMcpServerConfig,
  McpServerInfo,
  McpTransportType,
} from '../../types.ts'
import { IconCode, IconLink } from '../ui/index.ts'

export interface ServerIconProps {
  server?: Partial<GlobalMcpServerConfig> | null
  serverInfo?: McpServerInfo | null
  transport?: McpTransportType | string
  size?: number
  className?: string
  style?: CSSProperties
}

export function ServerIcon({
  server,
  serverInfo,
  transport,
  size = 16,
  className,
  style,
}: ServerIconProps) {
  const [imgError, setImgError] = useState(false)

  const info = serverInfo ?? server?.serverInfo
  const iconSrc =
    !imgError && info?.icons && info.icons.length > 0
      ? info.icons[0].src
      : undefined

  useEffect(() => {
    setImgError(false)
  }, [iconSrc])

  const transportType = transport ?? server?.transport ?? 'streamable-http'
  const isStdio = transportType === 'stdio'

  if (iconSrc) {
    const imgClasses = ['dsh-ss-server-icon-img', className]
      .filter(Boolean)
      .join(' ')
    return (
      <img
        src={iconSrc}
        alt={
          info?.title ||
          info?.name ||
          server?.name ||
          server?.id ||
          'MCP Server Icon'
        }
        className={imgClasses}
        style={{ width: size, height: size, ...style }}
        onError={() => setImgError(true)}
      />
    )
  }

  const fallbackClasses = ['dsh-ss-server-icon', className]
    .filter(Boolean)
    .join(' ')
  const fallbackIcon = isStdio ? (
    <IconCode size={size} className={style ? undefined : className} />
  ) : (
    <IconLink size={size} className={style ? undefined : className} />
  )

  if (style) {
    return (
      <span className={fallbackClasses} style={style}>
        {fallbackIcon}
      </span>
    )
  }

  return fallbackIcon
}

export const serverIconStyles = `
.dsh-ss-server-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
}

.dsh-ss-server-icon-img {
  display: block;
  object-fit: contain;
  border-radius: var(--dsw-radius-xs);
  flex: none;
}
`
