import { useEffect, useState } from 'react'
import { useLocale } from '../context/LocaleContext'

type BuildIdentity = { version: string; sha: string }
type RemoteVersion = { version?: string; sha?: string; commit?: string }

const buildIdentity: BuildIdentity = import.meta.env.APP_BUILD ?? { version: '', sha: '' }

const isSha = (value: string): boolean => /^[a-f0-9]{7,40}$/i.test(value)

const initialLabel = (): string =>
  isSha(buildIdentity.sha) ? `v${buildIdentity.version} · ${buildIdentity.sha}` : 'Versión no disponible'

async function fetchVersion(signal: AbortSignal): Promise<RemoteVersion | null> {
  try {
    const response = await fetch('/version.json', { cache: 'no-store', signal })
    if (!response.ok) return null
    return (await response.json()) as RemoteVersion
  } catch {
    // version.json inaccesible (offline o 404): no hay error que mostrar al visitante.
    return null
  }
}

const VersionBadge = () => {
  const { ui } = useLocale()
  const [label, setLabel] = useState(initialLabel)
  const [updateAvailable, setUpdateAvailable] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    let loading = false
    async function load() {
      if (loading) return
      loading = true
      try {
        const remote = await fetchVersion(controller.signal)
        if (controller.signal.aborted || !remote) return
        const remoteSha = remote.sha || remote.commit || ''
        if (!isSha(buildIdentity.sha)) {
          if (remote.version) setLabel(isSha(remoteSha) ? `v${remote.version} · ${remoteSha}` : `v${remote.version}`)
        } else if (isSha(remoteSha) && (remote.version !== buildIdentity.version || remoteSha !== buildIdentity.sha)) {
          setUpdateAvailable(true)
        }
      } finally {
        loading = false
      }
    }
    void load()
    window.addEventListener('focus', load)
    return () => {
      controller.abort()
      window.removeEventListener('focus', load)
    }
  }, [])

  const handleUpdate = () => {
    setRefreshing(true)
    window.location.reload()
  }

  return (
    <span className="version-badge">
      <span className="version-badge-label">{label}</span>
      {updateAvailable && (
        <button type="button" className="version-badge-action" disabled={refreshing} onClick={handleUpdate}>
          {refreshing ? ui.footer.updatingLabel : ui.footer.updateLabel}
        </button>
      )}
    </span>
  )
}

export default VersionBadge
