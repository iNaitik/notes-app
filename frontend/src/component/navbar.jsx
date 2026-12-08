function Navbar({ connectionStatus }) {
  const isConnected = connectionStatus === 'connected'
  const statusLabel = isConnected ? 'Live sync active' : connectionStatus === 'connecting' ? 'Connecting...' : 'Reconnecting...'

  return (
    <nav className="topbar" aria-label="Main navigation">
      <div className="topbar-inner">
        <a className="brand" href="/" aria-label="Notely home">
          <svg className="brand-icon" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M6.5 3.75h7.25l4.75 4.75v11.75H6.5V3.75Z" />
            <path d="M13.5 3.75V9h5M9.5 13h6M9.5 16.5h6" />
          </svg>
          <span>Notely</span>
        </a>

        <div
          className={`connection-status ${isConnected ? 'is-connected' : 'is-disconnected'}`}
          role="status"
          aria-live="polite"
        >
          <span className="connection-dot" aria-hidden="true" />
          <span>{statusLabel}</span>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
