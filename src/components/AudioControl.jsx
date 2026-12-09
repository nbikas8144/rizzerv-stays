import { RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useAudio } from '../hooks/useAudio'

export function AudioControl() {
  const { enabled, playing, available, toggle, replay } = useAudio()
  return <div className="flex items-center gap-1" data-sound-control>
    <button type="button" className="header-icon" aria-label={enabled ? 'Turn welcome sound off' : 'Turn welcome sound on'}
      title={available ? undefined : 'Welcome speech is unavailable in this browser'} disabled={!available} onClick={toggle}>
      {enabled ? <Volume2 size={16} /> : <VolumeX size={16} />}
    </button>
    {playing && <span className="sound-bars" role="img" aria-label="Welcome playing"><i /><i /><i /></span>}
    <button type="button" className="header-icon" aria-label="Replay welcome" onClick={replay} disabled={!enabled || !available}>
      <RotateCcw size={16} />
    </button>
  </div>
}
