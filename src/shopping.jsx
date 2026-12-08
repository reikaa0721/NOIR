import React, { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Heart, Minus, Plus, Search, ShoppingBag, X } from 'lucide-react'
import { findProduct, formatPrice, imagePath, maxQuantity, products } from './catalog'
import { cartValue } from './store'

export function Panel({ name, title, onClose, children }) {
  const dialog = useRef(null)
  const heading = useRef(null)

  useEffect(() => {
    const element = dialog.current
    const active = document.activeElement
    const previousOverflow = document.body.style.overflow
    element.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      element.close()
      document.body.style.overflow = previousOverflow
      if (active instanceof HTMLElement && document.contains(active) && document.activeElement === document.body) active.focus()
    }
  }, [])

  useEffect(() => {
    if (name === 'search') dialog.current.querySelector('input')?.focus()
    else heading.current.focus()
  }, [name])

  return <dialog className="panel" ref={dialog} aria-labelledby="panel-title"
    onCancel={(event) => { event.preventDefault(); onClose() }}
    onKeyDown={(event) => {
      if (event.key === 'Escape' && !event.nativeEvent.isComposing) {
        event.preventDefault()
        onClose()
      }
    }}
    onClick={(event) => { if (event.target === event.currentTarget) onClose() }}>
    <div className="panel-box">
      <div className="panel-header">
        <h2 id="panel-title" tabIndex="-1" ref={heading}>{title}</h2>
        <button type="button" className="icon-button" aria-label="关闭" onClick={onClose}><X size={22} /></button>
      </div>
      {children}
    </div>
  </dialog>
}

function Empty({ icon, title, onClose }) {
  return <div className="panel-empty">{icon}<p>{title}</p><Link className="text-link" to="/collection" onClick={onClose}>浏览系列 <ArrowRight size={16} /></Link></div>
}

function ProductThumb({ product }) {
  return <>
    <img src={imagePath(product.image)} width="76" height="76" alt="" />
    <span><strong>{product.name}</strong><small>{product.subtitle}</small></span>
  </>
}

export function CartContents({ cart, onQuantity, onClose, onProduct }) {
  if (!cart.length) return <Empty icon={<ShoppingBag size={26} />} title="购物袋里还没有作品" onClose={onClose} />
  return <>
    <ul className="panel-list cart-list">
      {cart.map(({ id, quantity }) => {
        const product = findProduct(id)
        return <li key={id} className="cart-line">
          <button className="product-thumb" onClick={() => onProduct(id)}><ProductThumb product={product} /></button>
          <span className="line-price">{formatPrice(product.price * quantity)}</span>
          <div className="line-actions">
            <div className="stepper">
              <button aria-label={'减少 ' + product.name + ' 数量'} disabled={quantity === 1} onClick={() => onQuantity(id, quantity - 1)}><Minus size={14} /></button>
              <output aria-label={product.name + ' 数量'}>{quantity}</output>
              <button aria-label={'增加 ' + product.name + ' 数量'} disabled={quantity >= maxQuantity} onClick={() => onQuantity(id, quantity + 1)}><Plus size={14} /></button>
            </div>
            <button className="remove-button" aria-label={'移除 ' + product.name} onClick={() => onQuantity(id, 0)}>移除</button>
          </div>
        </li>
      })}
    </ul>
    <div className="panel-end">
      <div className="price-total" aria-live="polite"><span>小计</span><strong>{formatPrice(cartValue(cart))}</strong></div>
      <Link className="button solid" to="/checkout" onClick={onClose}>前往演示结账 <ArrowRight size={17} /></Link>
    </div>
  </>
}

export function SavedContents({ saved, onProduct, onToggle, onClose }) {
  if (!saved.length) return <Empty icon={<Heart size={26} />} title="还没有收藏作品" onClose={onClose} />
  return <ul className="panel-list">
    {saved.map((id) => <li key={id} className="simple-line">
      <button className="product-thumb" onClick={() => onProduct(id)}><ProductThumb product={findProduct(id)} /></button>
      <button className="icon-button" aria-label={'取消收藏 ' + findProduct(id).name} onClick={() => onToggle(id)}><Heart size={17} fill="currentColor" /></button>
    </li>)}
  </ul>
}

export function SearchContents({ onProduct }) {
  const [query, setQuery] = useState('')
  const keywords = query.trim().toLocaleLowerCase().split(/\s+/)
  const results = products.filter(({ name, subtitle, category, color }) => {
    const text = [name, subtitle, category, color].join(' ').toLocaleLowerCase()
    return keywords.every((keyword) => text.includes(keyword))
  })

  return <>
    <div className="search-field">
      <Search size={18} />
      <input type="search" aria-label="输入作品名称或类别" placeholder="输入作品名称或类别" value={query} onChange={(event) => setQuery(event.target.value)} />
    </div>
    <p className="search-status" aria-live="polite">{query.trim() ? (results.length ? results.length + ' 件符合关键词的作品' : '没有找到匹配的作品') : '全部作品'}</p>
    <ul className="panel-list search-results">
      {results.map((product) => <li key={product.id} className="simple-line">
        <button className="product-thumb" onClick={() => onProduct(product.id)}><ProductThumb product={product} /><ArrowRight size={16} /></button>
      </li>)}
    </ul>
  </>
}
