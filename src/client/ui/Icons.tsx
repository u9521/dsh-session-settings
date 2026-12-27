import type { SVGProps } from 'react'

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  'width' | 'height' | 'strokeWidth'
> {
  size?: number
  strokeWidth?: number
}

function baseSvgProps(
  size: number,
  strokeWidth: number,
  extra?: SVGProps<SVGSVGElement>,
): SVGProps<SVGSVGElement> {
  return {
    width: size,
    height: size,
    viewBox: '0 0 16 16',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
    focusable: false,
    ...extra,
  }
}

export function IconSettings({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle vectorEffect="non-scaling-stroke" cx="8" cy="8" r="2.2" />
      <path
        vectorEffect="non-scaling-stroke"
        d="M6.9 2.2h2.2l.4 1.6c.4.12.78.28 1.13.48l1.42-.84 1.55 1.55-.84 1.42c.2.35.36.73.48 1.13l1.6.4v2.2l-1.6.4c-.12.4-.28.78-.48 1.13l.84 1.42-1.55 1.55-1.42-.84c-.35.2-.73.36-1.13.48l-.4 1.6H6.9l-.4-1.6a4.7 4.7 0 0 1-1.13-.48l-1.42.84-1.55-1.55.84-1.42a4.7 4.7 0 0 1-.48-1.13l-1.6-.4V6.9l1.6-.4c.12-.4.28-.78.48-1.13L2.4 3.95l1.55-1.55 1.42.84c.35-.2.73-.36 1.13-.48l.4-1.6Z"
      />
    </svg>
  )
}

export function IconSliders({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M2.2 4h3.3M8.5 4h5.3M2.2 8h7.3M12.5 8h1.3M2.2 12h4.3M9.5 12h4.3"
      />
      <circle vectorEffect="non-scaling-stroke" cx="7" cy="4" r="1.5" />
      <circle vectorEffect="non-scaling-stroke" cx="11" cy="8" r="1.5" />
      <circle vectorEffect="non-scaling-stroke" cx="8" cy="12" r="1.5" />
    </svg>
  )
}

export function IconServer({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <rect
        vectorEffect="non-scaling-stroke"
        x="2"
        y="2.5"
        width="12"
        height="4.5"
        rx="1.2"
      />
      <rect
        vectorEffect="non-scaling-stroke"
        x="2"
        y="9"
        width="12"
        height="4.5"
        rx="1.2"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M4.6 4.75h.01M4.6 11.25h.01M7.5 4.75h3.8M7.5 11.25h3.8"
      />
    </svg>
  )
}

export function IconSkill({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 1.8l1.65 3.6 3.95.48-2.92 2.7.77 3.92L8 10.55 4.55 12.5l.77-3.92L2.4 5.88l3.95-.48L8 1.8Z"
      />
    </svg>
  )
}

export function IconSparkles({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M7.2 2.2L8.35 5.65L11.8 6.8L8.35 7.95L7.2 11.4L6.05 7.95L2.6 6.8L6.05 5.65L7.2 2.2Z"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M12.3 10.1l.5 1.5 1.5.5-1.5.5-.5 1.5-.5-1.5-1.5-.5 1.5-.5.5-1.5Z"
      />
    </svg>
  )
}

export function IconShield({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 1.8l5 2v4.1c0 3.1-2.1 5.4-5 6.3-2.9-.9-5-3.2-5-6.3V3.8l5-2Z"
      />
      <path vectorEffect="non-scaling-stroke" d="M5.8 8.1l1.5 1.5 3-3.1" />
    </svg>
  )
}

export function IconCpu({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <rect
        vectorEffect="non-scaling-stroke"
        x="4.2"
        y="4.2"
        width="7.6"
        height="7.6"
        rx="1.2"
      />
      <rect
        vectorEffect="non-scaling-stroke"
        x="6.4"
        y="6.4"
        width="3.2"
        height="3.2"
        rx="0.4"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M6 2v2.2M10 2v2.2M6 11.8V14M10 11.8V14M2 6h2.2M2 10h2.2M11.8 6H14M11.8 10H14"
      />
    </svg>
  )
}

export function IconGitFork({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle vectorEffect="non-scaling-stroke" cx="4.5" cy="3.5" r="1.5" />
      <circle vectorEffect="non-scaling-stroke" cx="11.5" cy="3.5" r="1.5" />
      <circle vectorEffect="non-scaling-stroke" cx="8" cy="12.5" r="1.5" />
      <path
        vectorEffect="non-scaling-stroke"
        d="M4.5 5v1.3c0 1.2.9 2.1 2.1 2.1h2.8c1.2 0 2.1-.9 2.1-2.1V5M8 8.4V11"
      />
    </svg>
  )
}

export function IconAgentPreset({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <rect
        vectorEffect="non-scaling-stroke"
        x="2.6"
        y="4.5"
        width="10.8"
        height="8.3"
        rx="2"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 2.2v2.3M5.8 8.5h.01M10.2 8.5h.01M6 10.6h4"
      />
    </svg>
  )
}

export function IconChecklist({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M2.5 4.2l1.2 1.2 2-2.2M7.8 4.2h5.7M2.5 8l1.2 1.2 2-2.2M7.8 8h5.7M2.5 11.8l1.2 1.2 2-2.2M7.8 11.8h5.7"
      />
    </svg>
  )
}

export function IconSearch({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle vectorEffect="non-scaling-stroke" cx="7" cy="7" r="4.5" />
      <path vectorEffect="non-scaling-stroke" d="M10.3 10.3L13.5 13.5" />
    </svg>
  )
}

export function IconRefresh({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M13.5 3.6v2.8h-2.8M2.5 12.4V9.6h2.8"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M12.9 9.7a5.3 5.3 0 0 1-9.3 1.4M3.1 6.3a5.3 5.3 0 0 1 9.3-1.4"
      />
    </svg>
  )
}

export function IconPlus({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path vectorEffect="non-scaling-stroke" d="M8 3.2v9.6M3.2 8h9.6" />
    </svg>
  )
}

export function IconEdit({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M11.3 2.4l2.3 2.3L5.4 12.9l-3 .7.7-3 8.2-8.2Z"
      />
      <path vectorEffect="non-scaling-stroke" d="M9.7 4l2.3 2.3" />
    </svg>
  )
}

export function IconTrash({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M2.6 4.2h10.8M6 4.2V2.8c0-.44.36-.8.8-.8h2.4c.44 0 .8.36.8.8v1.4"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M4.2 4.2l.6 8.8c.04.56.5 1 1.06 1h4.28c.56 0 1.02-.44 1.06-1l.6-8.8"
      />
      <path vectorEffect="non-scaling-stroke" d="M6.8 7.2v4M9.2 7.2v4" />
    </svg>
  )
}

export function IconPlay({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M4.4 2.9l8.5 5.1-8.5 5.1V2.9Z"
      />
    </svg>
  )
}

export function IconCheck({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path vectorEffect="non-scaling-stroke" d="M3 8.4l3.3 3.3L13 4.6" />
    </svg>
  )
}

export function IconClose({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path vectorEffect="non-scaling-stroke" d="M4 4l8 8M12 4l-8 8" />
    </svg>
  )
}

export function IconCopy({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <rect
        vectorEffect="non-scaling-stroke"
        x="5.6"
        y="5.6"
        width="7.8"
        height="7.8"
        rx="1.2"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M10.4 5.6V3.8c0-.66-.54-1.2-1.2-1.2H3.8c-.66 0-1.2.54-1.2 1.2v5.4c0 .66.54 1.2 1.2 1.2h1.8"
      />
    </svg>
  )
}

export function IconCode({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M5.4 4.8L2.2 8l3.2 3.2M10.6 4.8L13.8 8l-3.2 3.2M9.2 3L6.8 13"
      />
    </svg>
  )
}

export function IconLink({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M6.7 9.3a2.8 2.8 0 0 0 3.96 0l1.94-1.94a2.8 2.8 0 1 0-3.96-3.96L7.5 4.54"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M9.3 6.7a2.8 2.8 0 0 0-3.96 0L3.4 8.64a2.8 2.8 0 1 0 3.96 3.96L8.5 11.46"
      />
    </svg>
  )
}

export function IconDownload({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 2.6v7.6M5 7.4l3 3 3-3M2.8 11.8v1c0 .55.45 1 1 1h8.4c.55 0 1-.45 1-1v-1"
      />
    </svg>
  )
}

export function IconUpload({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 10.4V2.8M5 5.6l3-3 3 3M2.8 11.8v1c0 .55.45 1 1 1h8.4c.55 0 1-.45 1-1v-1"
      />
    </svg>
  )
}

export function IconWarning({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M7.14 2.74a1 1 0 0 1 1.72 0l5.02 8.76A1 1 0 0 1 13.02 13H2.98a1 1 0 0 1-.86-1.5l5.02-8.76Z"
      />
      <path vectorEffect="non-scaling-stroke" d="M8 6.1v3M8 11.1h.01" />
    </svg>
  )
}

export function IconInfo({ size = 16, strokeWidth = 1.5, ...rest }: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle vectorEffect="non-scaling-stroke" cx="8" cy="8" r="5.6" />
      <path vectorEffect="non-scaling-stroke" d="M8 7.5v3.4M8 5.3h.01" />
    </svg>
  )
}

export function IconCheckCircle({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle vectorEffect="non-scaling-stroke" cx="8" cy="8" r="5.6" />
      <path vectorEffect="non-scaling-stroke" d="M5.6 8.2l1.65 1.65L10.5 6.4" />
    </svg>
  )
}

export function IconErrorCircle({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle vectorEffect="non-scaling-stroke" cx="8" cy="8" r="5.6" />
      <path vectorEffect="non-scaling-stroke" d="M6 6l4 4M10 6l-4 4" />
    </svg>
  )
}

export function IconChevronDown({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path vectorEffect="non-scaling-stroke" d="M4.2 6.2L8 10l3.8-3.8" />
    </svg>
  )
}

export function IconChevronRight({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path vectorEffect="non-scaling-stroke" d="M6.2 4.2L10 8l-3.8 3.8" />
    </svg>
  )
}

export function IconLoading({
  size = 16,
  strokeWidth = 1.5,
  className,
  ...rest
}: IconProps) {
  const classes = ['dsh-ss-icon-spin', className].filter(Boolean).join(' ')
  return (
    <svg {...baseSvgProps(size, strokeWidth, { className: classes, ...rest })}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 2.4a5.6 5.6 0 1 1-5.1 3.3"
      />
    </svg>
  )
}

export function IconFolder({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M2.2 4.4c0-.66.54-1.2 1.2-1.2h3l1.3 1.5h4.9c.66 0 1.2.54 1.2 1.2v5.7c0 .66-.54 1.2-1.2 1.2H3.4c-.66 0-1.2-.54-1.2-1.2V4.4Z"
      />
    </svg>
  )
}

export function IconGlobe({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <circle vectorEffect="non-scaling-stroke" cx="8" cy="8" r="5.6" />
      <path
        vectorEffect="non-scaling-stroke"
        d="M2.6 8h10.8M8 2.4c1.6 1.5 2.4 3.5 2.4 5.6S9.6 12.1 8 13.6C6.4 12.1 5.6 10.1 5.6 8S6.4 3.9 8 2.4Z"
      />
    </svg>
  )
}

export function IconLayers({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M8 2.2l5.8 3.1L8 8.4 2.2 5.3 8 2.2Z"
      />
      <path
        vectorEffect="non-scaling-stroke"
        d="M2.2 8.2L8 11.3l5.8-3.1M2.2 11L8 14.1l5.8-3.1"
      />
    </svg>
  )
}

export function IconExternalLink({
  size = 16,
  strokeWidth = 1.5,
  ...rest
}: IconProps) {
  return (
    <svg {...baseSvgProps(size, strokeWidth, rest)}>
      <path
        vectorEffect="non-scaling-stroke"
        d="M9.4 2.6h4v4M13.4 2.6L7.6 8.4M12.2 9.2v3.1c0 .6-.5 1.1-1.1 1.1H3.7c-.6 0-1.1-.5-1.1-1.1V4.9c0-.6.5-1.1 1.1-1.1h3.1"
      />
    </svg>
  )
}

export const iconStyles = `
@keyframes dsh-ss-spin {
  from { transform: rotate(0deg); }
  to { transform: rotate(360deg); }
}

.dsh-ss-icon-spin {
  animation: dsh-ss-spin 0.9s linear infinite;
}

@media (prefers-reduced-motion: reduce) {
  .dsh-ss-icon-spin {
    animation: none;
  }
}
`
