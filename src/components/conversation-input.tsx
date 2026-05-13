import { ArrowUp, Mic, Paperclip } from "lucide-react"
import { useRef } from "react"

export function ConversationInput() {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  function resizeTextarea() {
    const textarea = textareaRef.current

    if (!textarea) {
      return
    }

    textarea.style.height = "auto"
    textarea.style.height = `${Math.min(textarea.scrollHeight, 220)}px`
  }

  return (
    <form className="mx-auto w-full max-w-5xl">
      <div className="rounded-3xl border border-white/[0.08] bg-[#1b1c1c] p-3 shadow-[0_24px_80px_rgba(0,0,0,0.28)]">
        <div className="flex min-h-36 flex-col gap-4 rounded-2xl bg-[#202121] px-6 py-5 ring-1 ring-white/[0.04]">
          <textarea
            ref={textareaRef}
            aria-label="Mensagem para o assistente financeiro"
            placeholder="Descreva uma despesa, envie um comprovante ou grave um audio..."
            rows={2}
            onInput={resizeTextarea}
            className="max-h-[220px] min-h-16 w-full resize-none overflow-y-auto bg-transparent text-[15px] leading-6 text-zinc-100 outline-none placeholder:text-zinc-500"
          />

          <div className="flex items-center justify-between gap-3">
            <p className="hidden text-xs font-medium text-zinc-600 sm:block">
              Assistente financeiro com IA
            </p>

            <div className="ml-auto flex items-center gap-2">
              <button
                type="button"
                aria-label="Anexar arquivo"
                className="grid size-10 place-items-center rounded-xl text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
              >
                <Paperclip aria-hidden="true" className="size-5" />
              </button>

              <button
                type="button"
                aria-label="Gravar audio"
                className="grid size-10 place-items-center rounded-xl text-zinc-500 transition-colors hover:bg-white/[0.06] hover:text-zinc-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
              >
                <Mic aria-hidden="true" className="size-5" />
              </button>

              <button
                type="submit"
                aria-label="Enviar mensagem"
                className="grid size-10 place-items-center rounded-xl bg-cyan-400 text-[#081112] shadow-[0_0_24px_rgba(34,211,238,0.22)] transition-all hover:bg-cyan-300 hover:shadow-[0_0_30px_rgba(34,211,238,0.34)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/40"
              >
                <ArrowUp aria-hidden="true" className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </form>
  )
}
