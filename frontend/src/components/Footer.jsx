import { Link } from 'react-router-dom'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-slate border-t border-fog/10 mt-20">
      <div className="container mx-auto px-6 py-12">
        <div className="grid md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/tracechain_logo.svg"
                alt="TraceChain Logo"
                className="w-10 h-10 object-contain drop-shadow-[0_0_8px_rgba(0,210,255,0.45)]"
              />
              <span className="font-display font-bold text-2xl text-white">
                Trace<span className="text-signal">Chain</span>
              </span>
            </div>
            <p className="text-fog text-sm leading-relaxed">
              Immutable product provenance and custody tracking powered by Avalanche blockchain.
            </p>
          </div>

          {/* Product */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Platform</h3>
            <ul className="space-y-2">
              <FooterLink to="/verify">Verify Product</FooterLink>
              <FooterLink to="/register">Register Batch</FooterLink>
              <FooterLink to="/transfer">Transfer Custody</FooterLink>
              <FooterLink to="/dashboard">Analytics Dashboard</FooterLink>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Resources</h3>
            <ul className="space-y-2">
              <FooterLink to="/verify">Public Scanner</FooterLink>
              <FooterLink to="/batch-register">Bulk Registry</FooterLink>
              <FooterLink to="https://testnet.snowtrace.io/address/0x7E713f9449bE814b3cAAc1ecbA47429De148E70B" external>Snowtrace Explorer</FooterLink>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h3 className="font-semibold mb-4 text-white">Network</h3>
            <ul className="space-y-2">
              <FooterLink to="https://avax.network" external>Avalanche C-Chain</FooterLink>
              <FooterLink to="https://faucet.avax.network/" external>Fuji Faucet</FooterLink>
              <FooterLink to="https://pinata.cloud" external>IPFS Decentralized Storage</FooterLink>
            </ul>
          </div>
        </div>

        <div className="border-t border-fog/10 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-fog text-sm">
            © {currentYear} TraceChain. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="https://avax.network"
              target="_blank"
              rel="noopener noreferrer"
              className="text-fog hover:text-signal transition-colors text-sm"
            >
              Powered by Avalanche Fuji
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function FooterLink({ to, external, children }) {
  if (external) {
    return (
      <li>
        <a
          href={to}
          target="_blank"
          rel="noopener noreferrer"
          className="text-fog hover:text-signal transition-colors text-sm"
        >
          {children}
        </a>
      </li>
    )
  }

  return (
    <li>
      <Link
        to={to}
        className="text-fog hover:text-signal transition-colors text-sm"
      >
        {children}
      </Link>
    </li>
  )
}
