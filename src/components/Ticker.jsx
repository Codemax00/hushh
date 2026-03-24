// Ticker banner — scrolling gold funding news bar
export default function Ticker() {
  const msg = '🔶\u00a0\u00a0FUNDING NEWS:\u00a0\u00a0Hushh.ai Secures $5 Million Strategic Investment from hushhTech.com\'s Evergreen Renaissance AI Fund\u00a0\u00a0\u00a0\u00a0\u00a0\u00a0'
  const repeated = Array(8).fill(msg).join('')

  return (
    <div className="w-full overflow-hidden bg-hushh-dark text-white text-xs font-sans py-2 select-none">
      <div className="ticker-inner whitespace-nowrap inline-block">
        <span>{repeated}</span>
        <span aria-hidden>{repeated}</span>
      </div>
    </div>
  )
}
