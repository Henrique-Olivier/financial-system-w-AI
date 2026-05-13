import { ConversationInput } from "@/components/conversation-input"

export function HomePage() {
  return (
    <section className="flex items-center justify-center px-5 md:min-h-dvh md:px-10">
      <div className="w-full max-w-5xl flex flex-col items-center justify-center gap-5 text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-400/80">
          Seu assistente financeiro
        </p>

        <h1 className="mt-5 text-4xl font-semibold tracking-[-0.04em] text-zinc-50 md:text-6xl">
          Ola, Henrique
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-zinc-500 md:text-lg">
          Como posso ajudar na sua gestao financeira hoje?
        </p>

        <div className="mt-12 w-full md:mt-14">
          <ConversationInput />
        </div>
      </div>
    </section>
  )
}
