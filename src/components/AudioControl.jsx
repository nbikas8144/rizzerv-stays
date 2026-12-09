import { useEffect, useRef } from 'react'
import { RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { useAudio } from '../hooks/useAudio'

export function AudioControl() {
  const { enabled, playing, available, toggle, replay } = useAudio()
  const clickAudio = useRef(null)

  useEffect(() => {
    if (!enabled) return
    const sound = clickAudio.current

    function playClick(event) {
      if (!event.isTrusted || !(event.target instanceof Element)) return
      const control = event.target.closest('button, a[href]')
      if (!control || control.matches(':disabled, [aria-disabled="true"]') || control.closest('[data-sound-control]')) return
      sound.currentTime = 0
      sound.play().catch(() => {})
    }

    document.addEventListener('click', playClick, true)
    return () => {
      document.removeEventListener('click', playClick, true)
      sound.pause()
    }
  }, [enabled])

  return <div className="flex items-center gap-1" data-sound-control>
    <audio ref={clickAudio} src={import.meta.env.BASE_URL + 'audio/button-click.wav'} preload="auto" hidden />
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
