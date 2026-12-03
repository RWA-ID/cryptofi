import { Fragment } from 'react'
import { SwapCard } from '../components/SwapCard.tsx'
import { ASSETS, COMMUNITY, FEE_RECIPIENT, STABLES, TOKENS } from '../lib/config.ts'
import { addrUrl, short } from '../lib/links.ts'

/** Listed tokens other than ETH, in the order they were added. */
const TRADED = ASSETS.filter((a) => a !== 'ETH')

const steps = [
  { n: '1', t: 'Connect your wallet', d: 'Any wallet through Reown AppKit or WalletConnect. No sign-up, no email.' },
  { n: '2', t: 'Approve the exact amount', d: 'A one-time ERC-20 approval to Permit2 — for this amount only, never unlimited.' },
  { n: '3', t: 'Sign a 30-minute permit', d: 'A gasless Permit2 signature scoped to the Universal Router and this amount.' },
  { n: '4', t: 'Swap via Universal Router', d: 'Your wallet sends the swap directly to Uniswap v4. Minimum received is enforced onchain.' },
]

const fees = [
  { v: 'Dynamic', t: 'Pool LP fee', d: 'Set per swap by a pool’s hook, or a fixed rate on hookless pools. Shown for every pool on your route. Paid to liquidity providers.' },
  { v: '0.25%', t: 'CryptoFi interface fee', d: 'Taken from the output by the router’s TAKE_PORTION action and sent to the 2-of-3 Safe.' },
  { v: 'Gas', t: 'Network fee', d: 'Paid in ETH to Robinhood Chain. Your wallet shows the estimate before you confirm.' },
  { v: 'None', t: 'Hidden spread', d: 'The quote is the Quoter’s output. No markup, no “best price” label, no route recommendation.' },
]

const limits = [
  { t: 'Third-party contracts.', d: 'Pools, hooks, Permit2 and every token are not CryptoFi’s. A hook can set the fee and may carry its own admin permissions.' },
  { t: 'RPC providers.', d: 'Quotes and balances are read through a public Robinhood Chain RPC or Alchemy. They see the requests your browser makes.' },
  { t: 'Gateways and DNS.', d: 'eth.limo and eth.link resolve the ENS name to IPFS. ENS is how you find CryptoFi, not something the swap depends on.' },
  { t: 'Your wallet and device.', d: 'If either is compromised, no interface can protect you. Read every prompt.' },
]

/** The hero text. On narrow screens Home hides it (swap only); the About page shows it. */
function Intro() {
  return (
    <div className="hero-intro">
      <span className="pill-note">
        <span className="live-dot" />
        cryptofi.eth · live on Robinhood Chain
      </span>
      <h1>Nothing to trust but the code.</h1>
      <p className="subhead">Self-custodial USDG and ETH swaps on Robinhood Chain.</p>
      <p className="hero-lede">
        A frontend-only interface for swapping USDG or ETH with cbBTC, stablecoins and Robinhood Chain community tokens against existing Uniswap v4 pools. No backend,
        no database, no accounts. Your wallet signs every transaction and talks to the contracts directly.
      </p>
      <div className="ctas">
        <a className="btn btn-dark" href="#swap">Start a swap</a>
        <a className="btn btn-light" href="#/transparency">Verify every contract</a>
      </div>
      <div className="stats">
        <div><b>0</b><span>project servers</span></div>
        <div><b>100%</b><span>self-custody</span></div>
        <div><b>2 of 3</b><span>Safe signers</span></div>
        <div><b>0.25%</b><span>interface fee, onchain</span></div>
      </div>
    </div>
  )
}

/** Everything below the hero, shared by Home (desktop) and About. */
function More() {
  return (
    <div className="home-more">
        <section className="features">
          <article className="feature green">
            <p className="kicker">Architecture</p>
            <h2>No backend. No accounts. No custody.</h2>
            <p>
              CryptoFi is a static site pinned to IPFS and served at cryptofi.eth. There is no project-operated server,
              database or account system processing your swaps. Your wallet talks to the chain; you sign; your assets
              stay yours.
            </p>
            <div className="reasons">
              {['NO_SERVER', 'NO_DATABASE', 'NO_ORDER_MATCHING', 'NO_LIQUIDITY_HELD'].map((r) => (
                <span key={r} className="reason">{r}</span>
              ))}
            </div>
          </article>
          <article className="feature pink">
            <svg viewBox="0 0 240 240" aria-hidden="true" className="rings">
              <circle cx="120" cy="120" r="118" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
              <circle cx="120" cy="120" r="88" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="1.5" />
              <circle cx="120" cy="120" r="58" fill="none" stroke="#fff" strokeOpacity=".8" strokeWidth="1.5" />
              <circle cx="120" cy="120" r="34" fill="none" stroke="#fff" strokeWidth="2" />
              <circle cx="120" cy="120" r="17" fill="#D1F38F" />
            </svg>
            <p className="kicker rose">Governance</p>
            <h2>2-of-3 Safe multisig.</h2>
            <p className="narrow">
              The interface fee goes to a Safe v1.5.0 with three owners and a threshold of two. No single signer can move
              it. CryptoFi deploys no contracts of its own, so there are no CryptoFi admin keys or upgrade switches on
              your swap.
            </p>
            <a href={addrUrl(FEE_RECIPIENT)} target="_blank" rel="noopener noreferrer" className="mono safe-link">
              {short(FEE_RECIPIENT)} ↗
            </a>
          </article>
        </section>

        <section className="band">
          <p className="kicker">What happens when you swap</p>
          <div className="steps">
            {steps.map((s) => (
              <div key={s.n} className="step">
                <span className="step-num">{s.n}</span>
                <div>
                  <h3>{s.t}</h3>
                  <p>{s.d}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="small">
            Selling ETH needs no approval — it’s sent as the transaction value. Every deadline is computed from chain
            time, not your device clock.
          </p>
        </section>

        <section className="section">
          <p className="kicker">Fees, itemized</p>
          <h2 className="section-title">Every fee shown before you sign.</h2>
          <div className="fees">
            {fees.map((f) => (
              <div key={f.t} className="fee">
                <b>{f.v}</b>
                <span className="fee-t">{f.t}</span>
                <span className="fee-d">{f.d}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="section pairs">
          <p className="kicker">Pairs</p>
          <h2 className="section-title">Supported pairs</h2>
          <p className="pairs-list">
            <span className="pair-name">USDG ↔ ETH</span>
            {TRADED.map((a) => (
              <Fragment key={a}>
                <span className="pairs-sep" aria-hidden> · </span>
                <span className="pair-name">{TOKENS[a].symbol}</span>
              </Fragment>
            ))}
          </p>
          <p className="small pairs-note">Every token after USDG ↔ ETH trades against both USDG and ETH.</p>
          <p className="small pairs-note">
            Listed in the order they were added. A listing means a pool passed the published{' '}
            <a href="#/list">listing criteria</a>. It is not an endorsement, a ranking or investment advice. <b>ETH</b> is
            the chain’s native gas asset; <b>cbBTC</b> is Coinbase Wrapped BTC, a token representation, not native
            bitcoin. {STABLES.join(' and ')} are dollar tokens from other issuers (Maple, United Stables): each is only as
            good as its issuer, and U’s contract is upgradeable by its issuer. {COMMUNITY.join(', ')} are community tokens: highly volatile, with thin markets, and they can lose all
            of their value. Same-symbol copies exist; CryptoFi pins each contract address, listed on{' '}
            <a href="#/transparency">Transparency</a>.
          </p>
        </section>

        <section className="limits">
          <div>
            <p className="kicker lime">Honest limits</p>
            <h2>A static frontend removes custody risk. It doesn’t make contracts safe.</h2>
            <p>Don’t trust the interface — verify it. Here’s what still sits between you and the chain.</p>
          </div>
          <ul>
            {limits.map((l) => (
              <li key={l.t}>
                <span className="limit-dot" />
                <span>
                  <b>{l.t}</b> <span className="limit-d">{l.d}</span>
                </span>
              </li>
            ))}
          </ul>
        </section>
    </div>
  )
}

export function Home() {
  return (
    <div className="home">
      <section className="hero">
        <Intro />
        <SwapCard />
      </section>
      <More />
    </div>
  )
}

/** Home without the swap card: the menu's "About CryptoFi" page on phones. */
export function About() {
  return (
    <div className="about">
      <section className="hero about-hero">
        <Intro />
      </section>
      <More />
    </div>
  )
}
