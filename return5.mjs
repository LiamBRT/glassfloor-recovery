// Run a verified GF5 release locally. Node 24, no packages or signing keys.
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { createServer } from 'node:http'

const [site, ...extra] = process.argv.slice(2)
if (!['dev', 'main'].includes(site) || extra.length) {
  console.error('Choose exactly one bank with node return5.mjs main or node return5.mjs dev')
  process.exit(1)
}
const [slug, expected] = site === 'main'
  ? ['gf5', '515cf89421b6694bb45ce104347522cae8381cde1ed735cff10906f18a1bcdad']
  : ['dev5', '54495ddb11994d616ff81e89f2c8f35606fb10571c5aeb6fdb35c263ea476601']
const bytes = readFileSync(new URL(slug + '.html', import.meta.url))
const sha = (data, encoding) => createHash('sha256').update(data).digest(encoding)
if (sha(bytes, 'hex') !== expected) throw Error('The wallet page differs from the verified release. Stop here.')

const hosted = 'https://exit.glassfloor.live'
const check = 'location.origin==="' + hosted + '"&&location.pathname==="/' + slug + '"'
const source = bytes.toString('utf8')
if (source.split(check).length !== 2) throw Error('Unexpected wallet page')
const server = createServer()
server.listen(0, '127.0.0.1', () => {
  const host = '127.0.0.1:' + server.address().port
  const origin = 'http://' + host
  // Preserve the exact path and all bank, wallet and transaction checks. A phone
  // cannot reach a desktop loopback port, so hide the mobile hand-off.
  const html = source.replace(check, check.replace(hosted, origin))
    .replace('</style>', '#openApp{display:none!important}</style>')
    .replaceAll('href="/', 'href="' + hosted + '/')
  const hash = pattern => "'sha256-" + sha(html.match(pattern)[1], 'base64') + "'"
  const policy = [
    "default-src 'none'", "base-uri 'none'", "form-action 'none'", "frame-ancestors 'none'",
    'connect-src https://api.devnet.solana.com',
    'script-src ' + hash(/<script type="module">([\s\S]*?)<\/script>/),
    'style-src ' + hash(/<style>([\s\S]*?)<\/style>/)
  ].join('; ')
  server.on('request', (req, res) => {
    if (req.method !== 'GET' || req.headers.host !== host || req.url !== '/' + slug) {
      res.writeHead(404).end()
      return
    }
    res.writeHead(200, {
      'Content-Type': 'text/html; charset=utf-8',
      'Content-Security-Policy': policy,
      'X-Frame-Options': 'DENY',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      'Cache-Control': 'no-store'
    })
    res.end(html)
  })
  console.log(origin + '/' + slug)
  console.log('GF5 ' + site + ' on Solana Devnet. Use a desktop wallet extension. Stop with Ctrl+C.')
})
