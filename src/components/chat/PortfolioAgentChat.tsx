import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from 'react'
import {
  ArrowPathIcon,
  PaperAirplaneIcon,
  SparklesIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { LuMessageSquare } from 'react-icons/lu'
import type { Locale, ProfileContent } from '../../data/types'
import type { UiCopy } from '../../i18n'
import {
  askPortfolioAgent,
  isPortfolioAgentConfigured,
  type AgentChatMessage,
} from '../../services/portfolioAgent'
import { useNotices } from '../common/Notices'

type PortfolioAgentChatProps = {
  locale: Locale
  content: ProfileContent
  copy: UiCopy['chatAgent']
}

type ChatMessage = {
  id: string
  role: AgentChatMessage['role']
  content: string
  seed?: boolean
}

const INLINE_TOKEN_REGEX =
  /\[([^\]\n]+)\]\(([^)\s]+)\)|\*\*([^*\n]+)\*\*|(?:https?:\/\/[^\s<>()]+|www\.[^\s<>()]+|[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}|\+?\d[\d\s().-]{6,}\d)/g
const BULLET_LINE_REGEX = /^[-*]\s+(.*)$/
const HEADING_LINE_REGEX = /^#{1,6}\s*(.+)$/

function stripTrailingPunctuation(value: string): { clean: string; trailing: string } {
  const match = value.match(/[.,!?;:]+$/)

  if (!match) {
    return { clean: value, trailing: '' }
  }

  return {
    clean: value.slice(0, -match[0].length),
    trailing: match[0],
  }
}

function isHttpLink(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

function isLikelyPhoneToken(value: string): boolean {
  const digits = value.replace(/\D/g, '')
  return digits.length >= 8 && (value.includes('+') || /[\s().-]/.test(value))
}

function toTelHref(phoneToken: string): string {
  const digits = phoneToken.replace(/\D/g, '')

  if (!digits.length) {
    return ''
  }

  return phoneToken.trim().startsWith('+') ? `tel:+${digits}` : `tel:${digits}`
}

function normalizeHref(rawHref: string): string | null {
  const href = rawHref.trim()

  if (!href.length) {
    return null
  }

  if (
    /^https?:\/\//i.test(href) ||
    /^mailto:/i.test(href) ||
    /^tel:/i.test(href) ||
    href.startsWith('#')
  ) {
    return href
  }

  if (/^www\./i.test(href)) {
    return `https://${href}`
  }

  return null
}

function getHrefFromToken(token: string): string | null {
  if (/^https?:\/\//i.test(token)) {
    return token
  }

  if (/^www\./i.test(token)) {
    return `https://${token}`
  }

  if (/^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/i.test(token)) {
    return `mailto:${token}`
  }

  if (isLikelyPhoneToken(token)) {
    return toTelHref(token)
  }

  return null
}

function getLinkClassName(isUser: boolean): string {
  return isUser
    ? 'font-semibold underline decoration-current underline-offset-2'
    : 'font-semibold underline underline-offset-2 text-[var(--accent)]'
}

function renderInlineContent(content: string, isUser: boolean, keyPrefix: string): ReactNode[] {
  const linkClassName = getLinkClassName(isUser)
  const nodes: ReactNode[] = []
  let lastIndex = 0
  let match: RegExpExecArray | null

  INLINE_TOKEN_REGEX.lastIndex = 0

  while ((match = INLINE_TOKEN_REGEX.exec(content)) !== null) {
    const fullMatch = match[0]
    const start = match.index

    if (start > lastIndex) {
      nodes.push(content.slice(lastIndex, start))
    }

    const markdownLabel = match[1]
    const markdownHrefRaw = match[2]
    const boldText = match[3]

    if (markdownLabel && markdownHrefRaw) {
      const href = normalizeHref(markdownHrefRaw)

      if (href) {
        nodes.push(
          <a
            key={`${keyPrefix}-md-${start}`}
            href={href}
            target={isHttpLink(href) ? '_blank' : undefined}
            rel={isHttpLink(href) ? 'noreferrer' : undefined}
            className={linkClassName}
          >
            {markdownLabel}
          </a>,
        )
      } else {
        nodes.push(fullMatch)
      }
    } else if (boldText) {
      nodes.push(
        <strong key={`${keyPrefix}-strong-${start}`} className="font-semibold">
          {boldText}
        </strong>,
      )
    } else {
      const { clean, trailing } = stripTrailingPunctuation(fullMatch)
      const href = getHrefFromToken(clean)

      if (href) {
        nodes.push(
          <a
            key={`${keyPrefix}-auto-${start}`}
            href={href}
            target={isHttpLink(href) ? '_blank' : undefined}
            rel={isHttpLink(href) ? 'noreferrer' : undefined}
            className={linkClassName}
          >
            {clean}
          </a>,
        )
      } else {
        nodes.push(fullMatch)
      }

      if (trailing) {
        nodes.push(trailing)
      }
    }

    lastIndex = start + fullMatch.length
  }

  if (lastIndex < content.length) {
    nodes.push(content.slice(lastIndex))
  }

  return nodes.length ? nodes : [content]
}

function renderChatMessageContent(content: string, isUser: boolean): ReactNode {
  const linkClassName = isUser
    ? 'marker:text-current'
    : 'marker:text-[var(--accent)]'
  const lines = content.split('\n')
  const blocks: ReactNode[] = []
  const pendingListItems: string[] = []

  const flushList = (key: string) => {
    if (!pendingListItems.length) {
      return
    }

    blocks.push(
      <ul key={`list-${key}`} className={`list-disc space-y-1 pl-5 ${linkClassName}`}>
        {pendingListItems.map((item, index) => (
          <li key={`list-${key}-item-${index}`}>{renderInlineContent(item, isUser, `li-${key}-${index}`)}</li>
        ))}
      </ul>,
    )

    pendingListItems.length = 0
  }

  for (let lineIndex = 0; lineIndex < lines.length; lineIndex += 1) {
    const line = lines[lineIndex]
    const trimmedLine = line.trim()

    const bulletMatch = trimmedLine.match(BULLET_LINE_REGEX)

    if (bulletMatch) {
      pendingListItems.push(bulletMatch[1])
      continue
    }

    flushList(String(lineIndex))

    if (!trimmedLine.length) {
      blocks.push(<div key={`space-${lineIndex}`} className="h-1" />)
      continue
    }

    const headingMatch = trimmedLine.match(HEADING_LINE_REGEX)

    if (headingMatch) {
      blocks.push(
        <p key={`heading-${lineIndex}`} className="font-semibold tracking-tight">
          {renderInlineContent(headingMatch[1], isUser, `heading-${lineIndex}`)}
        </p>,
      )
      continue
    }

    blocks.push(
      <p key={`paragraph-${lineIndex}`} className="leading-relaxed">
        {renderInlineContent(trimmedLine, isUser, `paragraph-${lineIndex}`)}
      </p>,
    )
  }

  flushList('final')

  return <div className="space-y-2">{blocks.length ? blocks : renderInlineContent(content, isUser, 'single')}</div>
}

function getMessageId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID()
  }

  return `${Date.now()}-${Math.random().toString(16).slice(2)}`
}

function getSeedMessage(introMessage: string): ChatMessage {
  return {
    id: 'seed-intro',
    role: 'assistant',
    content: introMessage,
    seed: true,
  }
}

function createMessage(role: ChatMessage['role'], content: string): ChatMessage {
  return {
    id: getMessageId(),
    role,
    content,
  }
}

const NOTICE_ID = 'assistant'

const PortfolioAgentChat = ({ locale, content, copy }: PortfolioAgentChatProps) => {
  const [isOpen, setIsOpen] = useState(false)
  const [inputValue, setInputValue] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>(() => [getSeedMessage(copy.introMessage)])

  const endOfMessagesRef = useRef<HTMLDivElement | null>(null)
  const isConfigured = useMemo(() => isPortfolioAgentConfigured(), [])
  const { notify, dismiss } = useNotices()

  const notifyFailure = (message: string) =>
    notify({ id: NOTICE_ID, tone: 'error', message: message.replace('{email}', content.contact.email) })

  useEffect(() => {
    setMessages([getSeedMessage(copy.introMessage)])
    setInputValue('')
  }, [copy.introMessage])

  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, isLoading, isOpen])

  const historyForAgent = useMemo<AgentChatMessage[]>(
    () =>
      messages
        .filter((message) => !message.seed)
        .map((message) => ({
          role: message.role,
          content: message.content,
        })),
    [messages],
  )

  const hasUserMessages = messages.some((message) => message.role === 'user')

  const sendMessage = async (rawMessage: string) => {
    const text = rawMessage.trim()

    if (!text || isLoading) {
      return
    }

    if (!isConfigured) {
      setInputValue(text)
      notifyFailure(copy.unavailableMessage)
      return
    }

    const question = createMessage('user', text)
    dismiss(NOTICE_ID)
    setMessages((prev) => [...prev, question])
    setInputValue('')
    setIsLoading(true)

    try {
      const assistantReply = await askPortfolioAgent({
        locale,
        content,
        userMessage: text,
        history: historyForAgent,
      })

      setMessages((prev) => [...prev, createMessage('assistant', assistantReply)])
    } catch (error) {
      if (import.meta.env.DEV) console.error('[portfolio-assistant]', error)
      // The unanswered question goes back to the field so retrying is one tap.
      setMessages((prev) => prev.filter((message) => message.id !== question.id))
      setInputValue((current) => current || text)
      notifyFailure(copy.errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void sendMessage(inputValue)
  }

  const handleQuickPrompt = (prompt: string) => {
    void sendMessage(prompt)
  }

  const resetChat = () => {
    dismiss(NOTICE_ID)
    setMessages([getSeedMessage(copy.introMessage)])
    setInputValue('')
  }

  return (
    <div className={`assistant-shell fixed z-50 flex max-h-[90vh] flex-col items-end ${isOpen ? 'w-[min(calc(100vw-2*var(--assistant-margin)),390px)]' : ''}`}>
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          className="assistant-button"
        >
          <LuMessageSquare size={18} aria-hidden="true" />
          {copy.openLabel}
        </button>
      )}

      {isOpen && (
        <section className="flex h-[min(74vh,600px)] w-full flex-col overflow-hidden rounded-none border border-[var(--surface-2)] bg-[var(--bg)]">
          <header className="flex items-start justify-between gap-3 border-b border-[var(--surface-2)] bg-[var(--surface)] px-3.5 py-2.5">
            <div className="min-w-0 space-y-0.5">
              <p className="flex items-center gap-2 font-display text-sm font-semibold text-[var(--ink)]">
                <SparklesIcon className="h-4 w-4 text-[var(--muted)]" />
                {copy.title}
              </p>
              <p className="text-xs text-[var(--muted)]">{copy.subtitle}</p>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                aria-label={copy.clearLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-none text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
              >
                <ArrowPathIcon className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label={copy.closeLabel}
                className="inline-flex h-11 w-11 items-center justify-center rounded-none text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--accent)]"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          </header>

          <div className="flex min-h-0 flex-1 flex-col">
            <div className="flex-1 space-y-3 overflow-y-auto px-3 py-3">
              {!hasUserMessages && (
                <div className="flex flex-wrap gap-2">
                  {copy.quickPrompts.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => handleQuickPrompt(prompt)}
                      className="min-h-11 rounded-none border border-[var(--surface-2)] bg-[var(--surface)] px-3 text-xs text-[var(--muted)] transition hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              )}

              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-none px-3 py-2 text-sm ${
                      message.role === 'user'
                        ? 'rounded-none bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'rounded-none border border-[var(--surface-2)] bg-[var(--surface)] text-[var(--ink)]'
                    }`}
                  >
                    {renderChatMessageContent(message.content, message.role === 'user')}
                  </div>
                </div>
              ))}

              {isLoading && (
                <div className="flex justify-start">
                  <p className="max-w-[86%] rounded-none border border-[var(--surface-2)] bg-[var(--surface)] px-3 py-2 text-sm text-[var(--muted)]">
                    {copy.loadingLabel}
                  </p>
                </div>
              )}

              <div ref={endOfMessagesRef} />
            </div>

            <form
              onSubmit={handleSubmit}
              className="border-t border-[var(--surface-2)] bg-[var(--bg)] p-2.5"
            >
              <div className="flex items-center gap-2">
                <input
                  value={inputValue}
                  onChange={(event) => setInputValue(event.target.value)}
                  placeholder={copy.placeholder}
                  className="h-11 w-full rounded-none border border-[var(--surface-2)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)] placeholder:text-[var(--muted)] focus:border-[var(--accent)]"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-none bg-[var(--accent)] text-[var(--accent-ink)] transition hover:bg-[var(--accent-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label={copy.sendLabel}
                >
                  <PaperAirplaneIcon className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </section>
      )}
    </div>
  )
}

export default PortfolioAgentChat
