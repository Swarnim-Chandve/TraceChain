import { motion, useReducedMotion } from 'framer-motion'
import { Link } from 'react-router-dom'

export default function Home() {
  const reduceMotion = useReducedMotion()

  return (
    <div className="relative overflow-hidden">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center px-6 md:px-12 lg:px-20 py-20">
        <div className="max-w-[1400px] mx-auto w-full">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-4xl space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-signal/10 border border-signal/30 backdrop-blur-md">
              <span className="w-2 h-2 rounded-full bg-signal animate-pulse" />
              <span className="text-xs font-mono text-signal uppercase tracking-wider">
                Avalanche Fuji C-Chain Protocol
              </span>
            </div>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <motion.div
                  animate={reduceMotion ? undefined : { rotate: [0, 360] }}
                  transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
                  className="text-signal text-5xl md:text-6xl flex-shrink-0"
                >
                  ✦
                </motion.div>
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-display font-bold leading-[1.05] tracking-tight">
                  <span className="text-white">DECENTRALIZED</span>
                  <br />
                  <span className="text-white">PROVENANCE &</span>
                  <br />
                  <span className="text-signal">CUSTODIAL LEDGER</span>
                </h1>
              </div>
            </div>

            <p className="text-lg md:text-xl text-fog leading-relaxed max-w-2xl">
              Next-generation cryptographic verification engineered on Avalanche. Eliminate counterfeit distribution, track real-time custody transitions, and provide zero-trust authenticity proofs for global supply chains.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Link to="/verify">
                <motion.div
                  whileHover={reduceMotion ? undefined : { scale: 1.03 }}
                  whileTap={reduceMotion ? undefined : { scale: 0.98 }}
                  className="btn-primary flex items-center gap-3 text-base uppercase tracking-wider font-semibold shadow-[0_0_20px_rgba(0,210,255,0.4)]"
                >
                  <span>Launch Scanner</span>
                  <span className="text-xl">→</span>
                </motion.div>
              </Link>
              <Link to="/register">
                <button type="button" className="btn-secondary text-base">
                  Register Batch
                </button>
              </Link>
              <Link to="/dashboard">
                <button type="button" className="btn-outline text-base">
                  View Analytics
                </button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Metrics Bar */}
      <section className="relative py-12 border-y border-fog/10 bg-slate/40 backdrop-blur-md">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <StatItem value="<500ms" label="On-Chain Latency" delay={0} />
            <StatItem value="100%" label="Cryptographic Proof" delay={0.1} />
            <StatItem value="Multi-Role" label="Custody Governance" delay={0.2} />
            <StatItem value="Zero-Trust" label="Verification Layer" delay={0.3} />
          </div>
        </div>
      </section>

      {/* Architecture & Features Grid */}
      <section className="relative py-28 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-16"
          >
            <div className="text-signal text-sm font-mono tracking-widest uppercase mb-3">
              Core Capabilities
            </div>
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-display font-bold mb-4">
              <span className="text-white">ENGINEERED FOR</span>{' '}
              <span className="text-signal">ABSOLUTE INTEGRITY</span>
            </h2>
            <p className="text-lg md:text-xl text-fog max-w-2xl">
              Enterprise blockchain security architecture combined with instant real-world auditing.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              icon="🛡️"
              title="Cryptographic Sealing"
              description="Every manufactured lot is cryptographically registered on Avalanche with immutable timestamps and tamper-evident records."
              delay={0}
            />
            <FeatureCard
              icon="📍"
              title="Autonomous Custody Tracking"
              description="Track continuous point-to-point transfers across certified manufacturers, logistics partners, and retail nodes."
              delay={0.1}
            />
            <FeatureCard
              icon="⚡"
              title="Sub-Second Verification"
              description="Zero-dependency scanner allowing auditors and end-users to confirm authenticity via QR codes or direct product IDs."
              delay={0.2}
            />
            <FeatureCard
              icon="🌐"
              title="Decentralized IPFS Storage"
              description="Dual-layer storage architecture combining rapid on-chain state verification with persistent IPFS document archiving."
              delay={0.3}
            />
            <FeatureCard
              icon="🚨"
              title="Anomaly & Fraud Heuristics"
              description="Automated multi-scan flags and suspicious velocity indicators protecting high-value inventory from replication."
              delay={0.4}
            />
            <FeatureCard
              icon="📦"
              title="High-Throughput Batch Intake"
              description="Enterprise ingestion tools capable of registering large manufacturing lots in unified atomic transactions."
              delay={0.5}
            />
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="relative py-24 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative p-10 md:p-16 rounded-2xl border border-signal/20 backdrop-blur-xl overflow-hidden shadow-[0_0_50px_rgba(0,210,255,0.15)]"
            style={{
              background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.85) 0%, rgba(7, 11, 20, 0.95) 100%)',
            }}
          >
            <div className="absolute -right-20 -bottom-20 w-80 h-80 rounded-full bg-signal/15 blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-3xl">
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">
                <span className="text-white">PROTECT ASSET INTEGRITY</span>{' '}
                <span className="text-signal">AT SCALE</span>
              </h2>
              <p className="text-lg text-fog mb-8 leading-relaxed">
                Join forward-thinking pharmaceutical, luxury, and technology enterprises securing mission-critical supply networks with verifiable trust.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/verify">
                  <button type="button" className="btn-primary px-8 text-base uppercase tracking-wider font-semibold">
                    Start Verification
                  </button>
                </Link>
                <Link to="/register">
                  <button type="button" className="btn-outline px-8 text-base">
                    Register New Asset
                  </button>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

function StatItem({ value, label, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className="text-center md:text-left"
    >
      <div className="text-3xl md:text-4xl font-mono font-bold text-signal mb-1">
        {value}
      </div>
      <div className="text-xs md:text-sm text-fog uppercase tracking-wider">
        {label}
      </div>
    </motion.div>
  )
}

function FeatureCard({ icon, title, description, delay }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ delay, duration: 0.6 }}
      whileHover={{ y: -6 }}
      className="relative p-8 rounded-xl bg-slate/70 border border-fog/15 hover:border-signal/40 transition-all duration-300 group backdrop-blur-sm shadow-glass hover:shadow-glass-hover"
    >
      <div className="text-4xl mb-4 transform group-hover:scale-110 transition-transform duration-300">{icon}</div>
      <h3 className="text-xl font-bold mb-3 text-white group-hover:text-signal transition-colors">{title}</h3>
      <p className="text-fog text-sm leading-relaxed">{description}</p>
    </motion.div>
  )
}
