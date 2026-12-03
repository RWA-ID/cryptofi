// Quotes every listed route, buy and sell, against USDG and against ETH, on live Robinhood Chain.
// Run: npm run verify-routes   (the listing bar: $100 each way at under 2% impact)
import { createPublicClient, http, parseUnits, formatUnits, type PublicClient } from 'viem'
import { robinhood, TOKENS, ASSETS, type Token } from '../src/lib/config.ts'
import { BASES, candidateRoutes, getQuotes } from '../src/lib/swap.ts'
const c = createPublicClient({ chain: robinhood, transport: http(undefined, { batch: true, retryCount: 4 }) }) as PublicClient

// $100 in each base. ETH is sized from the live ETH/USDG quote.
const ethFor100 = (await getQuotes(c, TOKENS.USDG, TOKENS.ETH, parseUnits('100', 6)))[0].userAmountOut
const size = { USDG: parseUnits('100', 6), ETH: ethFor100 }
const pct = (x?: number) => `${((x ?? 0) * 100).toFixed(2)}%`
let bad = 0
for (const base of BASES) {
  const B: Token = TOKENS[base]
  console.log(`\n== against ${base} (in: ${formatUnits(size[base], B.decimals)} ${base})`)
  for (const a of ASSETS) {
    if (a === base) continue
    const t = TOKENS[a]
    const nRoutes = candidateRoutes(B, t).length
    const buy = await getQuotes(c, B, t, size[base])
    const got = buy[0] ? buy[0].userAmountOut : 0n
    const sell = got > 0n ? await getQuotes(c, t, B, got) : []
    const back = sell[0] ? Number(formatUnits(sell[0].userAmountOut, B.decimals)) / Number(formatUnits(size[base], B.decimals)) : 0
    const ok = !!buy[0] && !!sell[0] && buy[0].priceImpact < 0.02 && sell[0].priceImpact < 0.02
    if (!ok) bad++
    console.log(`${ok ? 'ok  ' : 'FAIL'} ${a.padEnd(11)} routes ${nRoutes}  buy ${buy.length}/${nRoutes} ${pct(buy[0]?.priceImpact).padStart(6)} via [${buy[0]?.route.label}]  | sell ${sell.length}/${nRoutes} ${pct(sell[0]?.priceImpact).padStart(6)} via [${sell[0]?.route.label}]  | round trip keeps ${(back * 100).toFixed(1)}%`)
  }
}
console.log(bad ? `\n${bad} pair(s) over the 2% bar` : '\nALL PAIRS UNDER THE 2% BAR')
