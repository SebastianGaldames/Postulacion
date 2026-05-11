interface Props {
  title: string
  subtitle?: string
}

export function SectionTitle({ title, subtitle }: Props) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        marginBottom: '12px',
      }}
    >
      <span
        style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '10px',
          fontWeight: 500,
          textTransform: 'uppercase',
          letterSpacing: '0.15em',
          color: 'var(--text-muted)',
          whiteSpace: 'nowrap',
        }}
      >
        {title}
      </span>
      <div style={{ flex: 1, height: '1px', background: 'var(--border)' }} />
      {subtitle && (
        <span
          style={{
            fontFamily: 'var(--font-ui)',
            fontSize: '10px',
            color: 'var(--text-faint)',
            whiteSpace: 'nowrap',
          }}
        >
          {subtitle}
        </span>
      )}
    </div>
  )
}
