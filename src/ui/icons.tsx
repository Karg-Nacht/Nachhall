interface IconProps {
  name: 'mark' | 'arrow' | 'back' | 'sound' | 'mute' | 'settings' | 'close' | 'pause'
}

export function Icon({ name }: IconProps) {
  const paths = {
    mark: <><path d="M12 2.5 20 12l-8 9.5L4 12Z"/><path d="M12 7v10M8.5 12h7"/></>,
    arrow: <path d="M3 12h17m-6-6 6 6-6 6"/>,
    back: <path d="M21 12H4m6-6-6 6 6 6"/>,
    sound: <path d="M3.5 9h4L12 5v14l-4.5-4h-4Zm12-1.6a7 7 0 0 1 0 9.2m2.8-12a11 11 0 0 1 0 14.8"/>,
    mute: <path d="M3.5 9h4L12 5v14l-4.5-4h-4Zm12 0 5 6m0-6-5 6"/>,
    settings: <path d="M3 6h7m4 0h7M3 12h12m4 0h2M3 18h3m4 0h11M10 4v4m5 2v4m-9 2v4"/>,
    close: <path d="m6 6 12 12M18 6 6 18"/>,
    pause: <path d="M9 5v14m6-14v14"/>,
  }

  return <svg aria-hidden="true" focusable="false" width="22" height="22" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round">{paths[name]}</svg>
}
