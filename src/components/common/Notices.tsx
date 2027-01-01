import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { LuCircleAlert, LuInfo, LuX } from 'react-icons/lu'
import { useLocale } from '../../context/LocaleContext'
import { addNotice, removeNotice, type Notice } from '../../lib/notices'

type NoticeApi = { notify: (notice: Notice) => void; dismiss: (id: string) => void }

const INFO_DURATION_MS = 6000

const NoticeContext = createContext<NoticeApi | undefined>(undefined)

function NoticeItem({ notice, closeLabel, dismiss }: { notice: Notice; closeLabel: string; dismiss: NoticeApi['dismiss'] }) {
  const Icon = notice.tone === 'error' ? LuCircleAlert : LuInfo

  useEffect(() => {
    // Errors stay until the visitor closes them: they carry the way to continue.
    if (notice.tone === 'error') return
    const timer = setTimeout(() => dismiss(notice.id), INFO_DURATION_MS)
    return () => clearTimeout(timer)
  }, [notice, dismiss])

  return (
    <div className={`notice notice--${notice.tone}`}>
      <Icon size={18} aria-hidden="true" />
      <p>{notice.message}</p>
      <button type="button" aria-label={closeLabel} onClick={() => dismiss(notice.id)}>
        <LuX size={18} aria-hidden="true" />
      </button>
    </div>
  )
}

export function NoticeProvider({ children }: { children: ReactNode }) {
  const { ui } = useLocale()
  const [notices, setNotices] = useState<Notice[]>([])
  const notify = useCallback((notice: Notice) => setNotices((list) => addNotice(list, notice)), [])
  const dismiss = useCallback((id: string) => setNotices((list) => removeNotice(list, id)), [])
  const api = useMemo(() => ({ notify, dismiss }), [notify, dismiss])

  const items = (tone: Notice['tone']) =>
    notices
      .filter((notice) => notice.tone === tone)
      .map((notice) => <NoticeItem key={notice.id} notice={notice} closeLabel={ui.layout.closeNoticeLabel} dismiss={dismiss} />)

  return (
    <NoticeContext.Provider value={api}>
      {children}
      {/* Live regions stay mounted so screen readers announce what is added later. */}
      <div className="notices">
        <div role="alert">{items('error')}</div>
        <div role="status">{items('info')}</div>
      </div>
    </NoticeContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useNotices(): NoticeApi {
  const context = useContext(NoticeContext)
  if (!context) throw new Error('useNotices must be used within a NoticeProvider')
  return context
}
