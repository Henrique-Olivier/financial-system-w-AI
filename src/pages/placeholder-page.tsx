type PlaceholderPageProps = {
  title: string
}

export function PlaceholderPage({ title }: PlaceholderPageProps) {
  return (
    <section className="flex min-h-dvh items-center justify-center px-6 py-10">
      <h1 className="text-sm font-medium text-zinc-600">{title}</h1>
    </section>
  )
}
