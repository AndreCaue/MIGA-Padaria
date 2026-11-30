import { useEffect, useRef, useState } from 'react'
import { MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react'
import { business, money, products } from './config'

export type ProductId = typeof products[number]['id']
export type Quantities = Partial<Record<ProductId, number>>
const storageKey = 'miga.basket.v1'

export function useBasket() {
  const [quantities, setQuantities] = useState<Quantities>(() => {
    try {
      const stored: unknown = JSON.parse(localStorage.getItem(storageKey) ?? '{}')
      if (!stored || typeof stored !== 'object') return {}
      return Object.fromEntries(products.flatMap(({ id }) => {
        const value = (stored as Record<string, unknown>)[id]
        return typeof value === 'number' && Number.isSafeInteger(value) && value > 0 ? [[id, value]] : []
      }))
    } catch {
      return {}
    }
  })
  useEffect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(quantities)) } catch { /* Basket stays usable in memory. */ }
  }, [quantities])

  function change(id: ProductId, amount: number | null) {
    setQuantities(previous => ({ ...previous, [id]: amount === null ? 0 : Math.max(0, (previous[id] ?? 0) + amount) }))
  }
  return { quantities, change, count: Object.values(quantities).reduce((sum, value) => sum + value, 0) }
}

export function Basket({ open, onClose, quantities, change }: {
  open: boolean
  onClose: () => void
  quantities: Quantities
  change: (id: ProductId, amount: number | null) => void
}) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [copyStatus, setCopyStatus] = useState('')
  const items = products.flatMap(product => {
    const quantity = quantities[product.id] ?? 0
    return quantity > 0 ? [{ ...product, quantity }] : []
  })
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const message = ['Olá, MIGA.! Gostaria de fazer um pedido:', '', ...items.map(item =>
    `${item.quantity} × ${item.name} — ${money(item.price * item.quantity)}`),
  '', `Total dos produtos: ${money(total)}`, 'Podemos combinar a entrega?'].join('\n')
  const checkout = /^\d{10,15}$/.test(business.whatsapp)
    ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(message)}`
    : null

  async function copyOrder() {
    try {
      await navigator.clipboard.writeText(message)
      setCopyStatus('Resumo copiado.')
    } catch {
      setCopyStatus('Selecione e copie o resumo abaixo.')
    }
  }

  useEffect(() => {
    const element = dialog.current
    if (open && element && !element.open) element.showModal()
    if (!open && element?.open) element.close()
  }, [open])

  return (
    <dialog ref={dialog} className="basket" aria-labelledby="basket-title" onClose={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}>
      <div className="basket-panel">
        <div className="basket-header">
          <h2 id="basket-title">Sua cesta.</h2>
          <button type="button" className="icon-button" aria-label="Fechar cesta" onClick={onClose}><X /></button>
        </div>
        <div className="basket-items">
          {items.length === 0 && <p>Sua cesta está vazia. Escolha seus favoritos no catálogo.</p>}
          {items.map(item => (
            <div className="basket-item" key={item.id}>
              <img src={item.image} alt="" width="80" height="80" />
              <div>
                <h3>{item.name}</h3>
                <p>{money(item.price * item.quantity)}</p>
                <div className="quantity">
                  <button type="button" aria-label={`Diminuir quantidade de ${item.name}`} onClick={() => change(item.id, -1)}><Minus size={16} /></button>
                  <span>{item.quantity}</span>
                  <button type="button" aria-label={`Aumentar quantidade de ${item.name}`} onClick={() => change(item.id, 1)}><Plus size={16} /></button>
                </div>
              </div>
              <button type="button" className="icon-button" aria-label={`Remover ${item.name}`} onClick={() => change(item.id, null)}><Trash2 size={17} /></button>
            </div>
          ))}
        </div>
        <div className="basket-total">
          <div><span>Subtotal</span><strong aria-live="polite">{money(total)}</strong></div>
          {items.length === 0 ? <button className="button primary" onClick={onClose}>Continuar escolhendo</button> :
            checkout ? <a className="button primary" href={checkout} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> Enviar pedido pelo WhatsApp</a> :
              <div className="checkout-pending">
                <p>O WhatsApp da MIGA. será divulgado em breve.</p>
                <button className="button primary" onClick={copyOrder}>Copiar resumo do pedido</button>
                <p role="status">{copyStatus}</p>
                {copyStatus.startsWith('Selecione') && <textarea readOnly aria-label="Resumo do pedido" value={message} />}
              </div>}
        </div>
      </div>
    </dialog>
  )
}
