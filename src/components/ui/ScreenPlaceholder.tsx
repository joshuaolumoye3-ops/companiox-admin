type ScreenPlaceholderProps = {
  section: string
  screenCount: number
  description?: string
}

export function ScreenPlaceholder({ section, screenCount, description }: ScreenPlaceholderProps) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-border bg-surface p-10 flex flex-col items-center justify-center text-center min-h-[60vh]">
      <p className="text-sm font-semibold text-brand-blue uppercase tracking-wide">
        {section}
      </p>
      <h2 className="mt-2 text-xl font-semibold text-text-primary">
        {screenCount} screen{screenCount > 1 ? 's' : ''} scoped for this section
      </h2>
      <p className="mt-2 text-sm text-text-secondary max-w-md">
        {description ??
          'This route is wired up and ready. Upload the Figma/Stitch design for this section and it will be implemented here, pixel-accurate.'}
      </p>
    </div>
  )
}
