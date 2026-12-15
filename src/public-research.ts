// This schema deliberately has no overlap with the private rank blend or watch list.
export type PublicFirm = {
  symbol: string
  name: string
  industry: string
  ind: number
  role: string
  style: string
  thesis: string
  pe: string
  pb: string
  url: string
}

export type PublicResearch = { schema: 1; stamp: string; date: string; stocks: PublicFirm[] }

const sectors = ['CXO', '创新药', '电网设备', 'AI 端侧', '国产算力', '智能驾驶', '黄金股', '商业航天']
const fields = ['name','symbol','industry','ind','role','style','thesis','pe','pb','url']
const sources = new Set([
  'static.cninfo.com.cn', 'dataclouds.cninfo.com.cn', 'www.hkexnews.hk', 'www1.hkexnews.hk',
  'disc.static.szse.cn', 'sns.sseinfo.com', 'big5.sse.com.cn', 'www.wuxibiologics.com.cn',
  'wuxixdc.com', 'tc.hspharm.com', 'www.3sbio.com', 'www.sugon.com', 'www.zte.com.cn',
  'zjgold.chinagoldgroup.com', 'vip.stock.finance.sina.com.cn', 'money.finance.sina.com.cn',
  'paper.cnstock.com', 'm.nbd.com.cn', 'm.10jqka.com.cn', 'pdf.dfcfw.com',
])

function exact(raw: unknown, keys: string[]): raw is Record<string, unknown> {
  return !!raw && typeof raw === 'object' && !Array.isArray(raw) &&
    Object.keys(raw).length === keys.length && keys.every(key => Object.hasOwn(raw, key))
}

function validSource(value: string) {
  const parts = /^https:\/\/([a-z0-9.]+)\/[\w./-]+(?:\?(?:id|uid)=\d+(?:&(?:nav_id|stockid)=\d+)?)?(?:#page=\d+)?$/.exec(value)
  return value.length <= 200 && !!parts && sources.has(parts[1]) && !value.includes('..')
}

function validDate(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value
}

function validFirm(raw: unknown, index: number): raw is PublicFirm {
  if (!exact(raw, fields) || fields.some(k => k !== 'ind' && typeof raw[k] !== 'string')) return false
  const f = raw as PublicFirm
  return f.industry === sectors[Math.floor(index / 10)] && f.ind === index % 10 + 1 &&
    /^(?:\d{5}\.HK|(?:60|68)\d{4}\.SH|(?:00|30)\d{4}\.SZ)$/.test(f.symbol) &&
    /^[\u4e00-\u9fffA-Za-z0-9-]{2,12}$/.test(f.name) &&
    /^[\u4e00-\u9fffA-Za-z0-9]{2,16}$/.test(f.role) &&
    ['成长型','稳健型','高弹性型','兑现待验证'].includes(f.style) &&
    /^[\u4e00-\u9fffA-Za-z0-9、。，]{8,64}$/.test(f.thesis) &&
    !/持仓|账户|自选|跟踪|首笔|减仓|加仓|仓位|提醒|星球|原分|作者|弛策|企鹅|私密|密钥|\d{5}/.test(f.name+f.role+f.thesis) &&
    /^-?\d{1,5}\.\d{2}$/.test(f.pe) && /^\d{1,5}\.\d{2}$/.test(f.pb) && validSource(f.url)
}

export function readPublicResearch(raw: unknown, today: string): PublicResearch | null {
  if (!exact(raw, ['schema','stamp','date','stocks']) || raw.schema !== 1 ||
    !validDate(raw.stamp) || !validDate(raw.date) || raw.date > raw.stamp || raw.stamp > today ||
    !Array.isArray(raw.stocks) || raw.stocks.length !== sectors.length * 10 ||
    !raw.stocks.every(validFirm) || new Set(raw.stocks.map(f => f.symbol)).size !== raw.stocks.length) return null
  return { schema: 1, stamp: raw.stamp, date: raw.date, stocks: raw.stocks }
}

export function comparePublicFirms(a: PublicFirm, b: PublicFirm, order: string) {
  const metric = (f: PublicFirm) => order === 'pe' ? (+f.pe > 0 ? +f.pe : Infinity)
    : order === 'pb' ? +f.pb : f.ind
  return metric(a) - metric(b) || a.ind - b.ind
}

type Searchable = Pick<PublicFirm,'industry'|'name'|'symbol'|'role'|'style'> & { permission: string }
type Filters = { sector?: string; perm?: string; style?: string; pending?: string; q?: string }

export function filterResearch<T extends Searchable>(items: T[], {sector,perm,style,pending,q}: Filters) {
  const term = q?.trim().toLowerCase()
  return items.filter(f => (!sector || f.industry === sector) && (!perm || f.permission === perm) &&
    (!style || f.style === style) && (!pending || f.style === '兑现待验证') &&
    (!term || (f.symbol + f.name + f.role).toLowerCase().includes(term)))
}
