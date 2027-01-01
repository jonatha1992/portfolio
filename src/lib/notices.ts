export type Notice = { id: string; tone: 'error' | 'info'; message: string }

export const removeNotice = (notices: Notice[], id: string): Notice[] => notices.filter((notice) => notice.id !== id)

// Same id replaces: a repeated failure must not pile up identical notices.
export const addNotice = (notices: Notice[], notice: Notice): Notice[] => [...removeNotice(notices, notice.id), notice]
