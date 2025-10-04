'use client'
import { useMemo, useState } from 'react'

/** ---------- Types ---------- */
type Product = {
  Code: string
  Name: string
  Strength?: string
  Pack?: string
  Category?: string
  TP: number
  Stock: number
}

/** ---------- Mock 30 products ---------- */
const PRODUCTS: Product[] = [
  { Code: '170', Name: 'ACENAC SR CAP', Strength: '200mg', Pack: "10's", Category: 'Tablets', TP: 399.5, Stock: 120 },
  { Code: '121', Name: 'AGNAR TAB', Strength: '10mg', Pack: "10's", Category: 'Tablets', TP: 765, Stock: 40 },
  { Code: '168', Name: 'ALL D DROPS', Strength: '400IU/ml', Pack: '10ml', Category: 'Drops', TP: 300.9, Stock: 25 },
  { Code: '138', Name: 'ANAFORTAN PLUS INJ', Pack: 'ampoule', Category: 'Injection', TP: 626.19, Stock: 12 },
  { Code: '059', Name: 'AZOMAX 250MG CAP', Strength: '250mg', Pack: "6's", Category: 'Capsule', TP: 590.34, Stock: 18 },
  { Code: '129', Name: 'CARDIOLITE 25MG TAB', Strength: '25mg', Pack: "10's", Category: 'Tablets', TP: 514.25, Stock: 30 },
  { Code: '130', Name: 'CARDIOLITE 50MG TAB', Strength: '50mg', Pack: "10's", Category: 'Tablets', TP: 839.83, Stock: 14 },
  { Code: '275', Name: 'CATAFEN 50MG TAB', Strength: '50mg', Pack: "10's", Category: 'Tablets', TP: 163.2, Stock: 100 },
  { Code: '107', Name: 'CECLOR 125MG SYP', Strength: '125mg/5ml', Pack: '60ml', Category: 'Syrup', TP: 340, Stock: 22 },
  { Code: '104', Name: 'CECLOR 250MG CAP', Strength: '250mg', Category: 'Capsule', TP: 531.25, Stock: 15 },
  { Code: '105', Name: 'CECLOR 500MG CAP', Strength: '500mg', Category: 'Capsule', TP: 952, Stock: 9 },
  { Code: '015', Name: 'CEFEGET 100MG SYP', Strength: '100mg/5ml', Pack: '60ml', Category: 'Syrup', TP: 242.48, Stock: 33 },
  { Code: '205', Name: 'CEFEXOL SYP', Pack: '60ml', Category: 'Syrup', TP: 242.49, Stock: 27 },
  { Code: '054', Name: 'CEFIGET 400MG CAP', Strength: '400mg', Category: 'Capsule', TP: 416.68, Stock: 20 },
  { Code: '016', Name: 'CEFIGET DS SYP', Pack: '60ml', Category: 'Syrup', TP: 280.5, Stock: 31 },
  { Code: '117', Name: 'CEFXONE 1G INJ', Strength: '1g', Category: 'Injection', TP: 365.5, Stock: 19 },
  { Code: '111', Name: 'CEFXONE 500IV INJ', Strength: '500mg', Category: 'Injection', TP: 233.75, Stock: 26 },
  { Code: '052', Name: 'CELBEXX 200MG CAP', Strength: '200mg', Category: 'Capsule', TP: 527.51, Stock: 11 },
  { Code: '213', Name: 'CHEER UP 10MG TAB', Strength: '10mg', Category: 'Tablets', TP: 461.77, Stock: 17 },
  { Code: '091', Name: 'CHYMORAL FORTE', Category: 'Tablets', TP: 224.93, Stock: 45 },
  { Code: '217', Name: 'CIPOCAIN DROPS', Category: 'Drops', TP: 142.8, Stock: 28 },
  { Code: '216', Name: 'CIPOTIC D DROPS', Category: 'Drops', TP: 160.65, Stock: 25 },
  { Code: '215', Name: 'CIPOTIC DROPS', Category: 'Drops', TP: 120.7, Stock: 24 },
  { Code: '242', Name: 'COLIGESIC DROP', Category: 'Drops', TP: 85, Stock: 60 },
  { Code: '230', Name: 'COLIGESIC SYP', Pack: '60ml', Category: 'Syrup', TP: 127.5, Stock: 42 },
  { Code: '081', Name: 'CORE 24 TAB', Category: 'Tablets', TP: 765, Stock: 13 },
  { Code: '195', Name: 'CYPRODIOL TAB', Category: 'Tablets', TP: 382.5, Stock: 18 },
  { Code: '019', Name: 'CYTOPAN 50MG TAB', Strength: '50mg', Category: 'Tablets', TP: 403.75, Stock: 20 },
  { Code: '020', Name: 'CYTOPAN 75MG TAB', Strength: '75mg', Category: 'Tablets', TP: 459, Stock: 18 },
  { Code: '246', Name: 'DYCLO P TAB', Category: 'Tablets', TP: 227.8, Stock: 36 },
]

/** ---------- Helpers ---------- */
const cx = (...xs: (string | false | undefined)[]) => xs.filter(Boolean).join(' ')
const money = (n: number) => n.toLocaleString()

/** ---------- Component ---------- */
export default function Page() {
  const [q, setQ] = useState('')
  const [qty, setQty] = useState<Record<string, number>>({})
  const [confirmOpen, setConfirmOpen] = useState(false)
  const [successOpen, setSuccessOpen] = useState(false)

  const filtered = useMemo(() => {
    const s = q.toLowerCase().trim()
    return PRODUCTS.filter(
      p =>
        !s ||
        `${p.Code} ${p.Name} ${p.Strength ?? ''} ${p.Pack ?? ''} ${p.Category ?? ''}`
          .toLowerCase()
          .includes(s),
    )
  }, [q])

  const cartItems = useMemo(
    () => Object.entries(qty).filter(([, v]) => (v || 0) > 0).map(([Code, Qty]) => ({ Code, Qty })),
    [qty],
  )

  const total = useMemo(
    () =>
      cartItems.reduce((sum, it) => {
        const p = PRODUCTS.find(x => x.Code === it.Code)
        return p ? sum + it.Qty * p.TP : sum
      }, 0),
    [cartItems],
  )

  const setQTY = (code: string, n: number) =>
    setQty(m => ({ ...m, [code]: Math.max(0, Math.floor(n || 0)) }))

  const add = (code: string) => setQTY(code, (qty[code] ?? 0) + 1)
  const sub = (code: string) => setQTY(code, Math.max(0, (qty[code] ?? 0) - 1))
  const remove = (code: string) =>
    setQty(m => {
      const n = { ...m }
      delete n[code]
      return n
    })

  const placeDisabled = cartItems.length === 0

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white text-slate-900">
      {/* Topbar */}
      <div className="sticky top-0 z-40 border-b bg-white/80 backdrop-blur">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
                Offer List
              </h1>
              <p className="text-xs text-slate-500">
                Clean, mobile-first catalogue • 30 products
              </p>
            </div>
            <div className="flex w-full gap-2 sm:w-auto">
              <input
                placeholder="Search code, name, strength, category…"
                onChange={e => setQ(e.target.value)}
                className="w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm shadow-sm outline-none focus:ring sm:w-96"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="mx-auto max-w-7xl px-4 py-6">
        {/* Mobile Cards */}
        <div className="grid grid-cols-1 gap-4 sm:hidden">
          {filtered.map(p => (
            <div
              key={p.Code}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-[0_6px_20px_rgba(0,0,0,0.06)]"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-base font-semibold leading-tight">{p.Name}</div>
                  <div className="mt-0.5 text-xs text-slate-500">Code: {p.Code}</div>
                  <div className="mt-1 text-xs text-slate-600">
                    {p.Strength || '—'}
                    {p.Pack ? ` • ${p.Pack}` : ''}
                    {p.Category ? ` • ${p.Category}` : ''}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-semibold">TP: {money(p.TP)}</div>
                  <div
                    className={cx(
                      'text-xs',
                      p.Stock > 0 ? 'text-emerald-600' : 'text-rose-600',
                    )}
                  >
                    Stock: {p.Stock}
                  </div>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => sub(p.Code)}
                  className="rounded-xl border px-3 py-2 text-sm"
                >
                  –
                </button>
                <input
                  type="number"
                  min={0}
                  value={qty[p.Code] ?? 0}
                  onChange={e => setQTY(p.Code, Number(e.target.value))}
                  className="w-24 rounded-xl border border-slate-200 px-3 py-2 text-sm shadow-sm"
                />
                <button
                  onClick={() => add(p.Code)}
                  className="rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white"
                >
                  +
                </button>
                {qty[p.Code] ? (
                  <button
                    onClick={() => remove(p.Code)}
                    className="ml-auto rounded-xl border px-3 py-2 text-sm"
                  >
                    Remove
                  </button>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="hidden overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-[0_6px_20px_rgba(0,0,0,0.06)] sm:block">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-100/70">
              <tr className="text-left text-slate-600">
                <th className="px-4 py-3">Code</th>
                <th className="px-4 py-3">Name</th>
                <th className="px-4 py-3">Strength</th>
                <th className="px-4 py-3">Pack</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">TP</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3">Qty</th>
                <th className="px-4 py-3"></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p, i) => (
                <tr key={p.Code} className={i % 2 ? 'bg-slate-50/70' : ''}>
                  <td className="px-4 py-3 font-medium">{p.Code}</td>
                  <td className="px-4 py-3">{p.Name}</td>
                  <td className="px-4 py-3">{p.Strength || '—'}</td>
                  <td className="px-4 py-3">{p.Pack || '—'}</td>
                  <td className="px-4 py-3">{p.Category || '—'}</td>
                  <td className="px-4 py-3">{money(p.TP)}</td>
                  <td className="px-4 py-3">{p.Stock}</td>
                  <td className="px-4 py-3">
                    <input
                      type="number"
                      min={0}
                      value={qty[p.Code] ?? 0}
                      onChange={e => setQTY(p.Code, Number(e.target.value))}
                      className="w-24 rounded-xl border border-slate-200 px-3 py-2"
                      placeholder="Qty"
                    />
                  </td>
                  <td className="px-4 py-3 text-right">
                    {qty[p.Code] ? (
                      <button
                        onClick={() => remove(p.Code)}
                        className="rounded-xl border px-3 py-2 text-sm"
                      >
                        Remove
                      </button>
                    ) : null}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Empty state */}
        {filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-slate-200 p-8 text-center text-slate-500">
            No results. Try a different search.
          </div>
        )}
      </div>

      {/* Sticky action bar */}
      <div className="sticky bottom-0 z-50 border-t bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center gap-3 px-4 py-3">
          <div className="text-sm text-slate-600">
            Items: {cartItems.reduce((a, b) => a + (b.Qty || 0), 0)}
          </div>
          <div className="ml-auto text-sm font-semibold">Total: {money(total)}</div>
          <button
            disabled={placeDisabled}
            onClick={() => setConfirmOpen(true)}
            className={cx(
              'rounded-2xl px-5 py-2 text-sm font-semibold shadow-sm transition',
              placeDisabled
                ? 'cursor-not-allowed bg-slate-200 text-slate-500'
                : 'bg-indigo-600 text-white hover:brightness-110',
            )}
          >
            Place Order
          </button>
        </div>
      </div>

      {/* Confirm Drawer */}
      {confirmOpen && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/40 p-4 sm:items-center">
          <div className="w-full max-w-lg animate-[fadeIn_.2s_ease] rounded-2xl bg-white p-4 shadow-2xl">
            <h3 className="text-lg font-semibold">Confirm Order</h3>
            <div className="mt-2 max-h-72 space-y-2 overflow-auto text-sm">
              {cartItems.map(it => {
                const p = PRODUCTS.find(x => x.Code === it.Code)!
                const line = it.Qty * p.TP
                return (
                  <div key={it.Code} className="flex items-center justify-between">
                    <div className="truncate">
                      {p.Name}{' '}
                      <span className="text-xs text-slate-500">
                        ({it.Code}) × {it.Qty}
                      </span>
                    </div>
                    <div className="tabular-nums">{money(line)}</div>
                  </div>
                )
              })}
            </div>
            <div className="mt-4 flex items-center justify-between border-t pt-3">
              <div className="text-sm font-semibold">Total: {money(total)}</div>
              <div className="flex gap-2">
                <button
                  onClick={() => setConfirmOpen(false)}
                  className="rounded-xl border px-4 py-2 text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    setConfirmOpen(false)
                    // success — UI only
                    setSuccessOpen(true)
                    // reset cart
                    setQty({})
                  }}
                  className="rounded-xl bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:brightness-110"
                >
                  Confirm
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Success Toast */}
      {successOpen && (
        <div
          className="fixed inset-x-0 bottom-4 z-50 mx-auto w-full max-w-md animate-[fadeInUp_.25s_ease] rounded-2xl border border-emerald-200 bg-white p-4 text-emerald-700 shadow-xl"
          onAnimationEnd={() => {
            // auto hide after 2.2s
            setTimeout(() => setSuccessOpen(false), 2200)
          }}
        >
          <div className="flex items-center gap-3">
            <div className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-emerald-100">
              ✓
            </div>
            <div className="text-sm">
              <div className="font-semibold">Order successful</div>
              <div className="text-xs text-emerald-600">
                Your order has been placed (demo). We’ll wire it to Google Sheets next.
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Tiny keyframes (inlined) */}
      <style jsx global>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
      `}</style>
    </main>
  )
}
