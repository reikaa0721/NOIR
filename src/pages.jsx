import React, { useEffect, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, ChevronDown, Heart } from 'lucide-react'
import { categories, findProduct, formatPrice, imagePath, maxQuantity, products } from './catalog'
import { cartValue } from './store'

function useTitle(title) {
  useEffect(() => {
    document.title = title + ' — NOIR'
    return () => { document.title = 'NOIR — 暗室系列' }
  }, [title])
}

export function Favorite({ product, saved, onToggle, className = '' }) {
  return <button type="button" className={'favorite ' + className} aria-label={product.name + ' 收藏'}
    aria-pressed={saved} onClick={() => onToggle(product.id)}><Heart size={17} fill={saved ? 'currentColor' : 'none'} /></button>
}

export function Collection({ embedded, saved, toggleSaved }) {
  const [params, setParams] = useSearchParams()
  const category = categories.includes(params.get('category')) ? params.get('category') : '全部'
  const sort = params.get('sort') || 'featured'
  const visible = products.filter((product) => category === '全部' || product.category === category)
  if (sort === 'price-asc') visible.sort((a, b) => a.price - b.price)
  if (sort === 'price-desc') visible.sort((a, b) => b.price - a.price)

  function filter(key, value, fallback) {
    const next = new URLSearchParams(params)
    if (value === fallback) next.delete(key)
    else next.set(key, value)
    setParams(next, { preventScrollReset: true, replace: true })
  }

  const Heading = embedded ? 'h2' : 'h1'
  return <section className={'collection shell ' + (embedded ? '' : 'collection-page')} id="collection" aria-labelledby="collection-title">
    {!embedded && <CollectionTitle />}
    <div className="collection-heading">
      <div>
        <p className="micro section-label"><span /> COLLECTION 01</p>
        <Heading id="collection-title" className="display">The Darkroom</Heading>
        <p className="collection-subtitle">暗室系列</p>
      </div>
      <div className="category-filter" aria-label="商品类别">
        {categories.map((item) => <button key={item} aria-pressed={category === item} onClick={() => filter('category', item, '全部')}>{item}</button>)}
      </div>
    </div>
    <div className="collection-toolbar">
      <span aria-live="polite">{visible.length} 件作品</span>
      <label className="sort-field"><select aria-label="排序" value={sort} onChange={(event) => filter('sort', event.target.value, 'featured')}>
        <option value="featured">编辑精选</option><option value="price-asc">价格从低到高</option><option value="price-desc">价格从高到低</option>
      </select><ChevronDown size={13} /></label>
    </div>
    <div className="product-grid">
      {visible.map((product, index) => <article key={product.id} className="product-card">
        <div className="card-image">
          <Link className="image-link" to={'/product/' + product.id} tabIndex="-1" aria-hidden="true">
            <img src={imagePath(product.image)} alt="" width="506" height="506" loading={index < 3 ? 'eager' : 'lazy'} />
          </Link>
          {product.badge && <span className="card-badge">{product.badge}</span>}
          <Favorite product={product} saved={saved.includes(product.id)} onToggle={toggleSaved} />
        </div>
        <div className="card-info">
          <div><h3><Link to={'/product/' + product.id}>{product.name}</Link></h3><p>{product.subtitle}</p></div>
          <span>{formatPrice(product.price)}</span>
        </div>
      </article>)}
    </div>
  </section>
}

function CollectionTitle() {
  useTitle('暗室系列')
  return null
}

export function Product({ saved, toggleSaved, onAdd, cart }) {
  const { id } = useParams()
  const product = findProduct(id)
  useTitle(product?.name ?? '页面未找到')
  if (!product) return <Missing />
  const { name, subtitle, image, price, swatch, color, description, material, dimensions, care } = product
  const atLimit = cart.some((line) => line.id === id && line.quantity >= maxQuantity)
  return <section className="shell product-page">
    <Link className="back-link" to="/collection"><ArrowLeft size={15} /> 暗室系列</Link>
    <div className="product-layout">
      <img className="product-photo" src={imagePath(image)} alt={color + subtitle} width="506" height="506" />
      <div className="product-content">
        <p className="micro section-label"><span /> COLLECTION 01 / {product.category}</p>
        <h1 className="display">{name}</h1>
        <p className="product-subtitle">{subtitle}</p>
        <p className="product-price">{formatPrice(price)}</p>
        <p className="body-copy">{description}</p>
        <div className="color-label"><span style={{ backgroundColor: swatch }} /> {color}</div>
        <div className="product-actions">
          <button className="button solid" disabled={atLimit} onClick={() => onAdd(id)}>{atLimit ? '已达到单件商品上限' : '加入购物袋'} <ArrowRight size={17} /></button>
          <Favorite product={product} saved={saved.includes(id)} onToggle={toggleSaved} />
        </div>
        <div className="product-details">
          <details open><summary>材质与尺寸 <ChevronDown size={15} /></summary><p>{material}</p><p>{dimensions}</p></details>
          <details><summary>保养方式 <ChevronDown size={15} /></summary><p>{care}</p></details>
        </div>
      </div>
    </div>
  </section>
}

export function Atelier() {
  useTitle('品牌工坊')
  return <section className="shell atelier-page">
    <div className="atelier-intro">
      <p className="micro section-label"><span /> THE MAISON</p>
      <h1 className="display">The NOIR Atelier</h1>
      <p className="body-copy">NOIR 是一个虚构的独立设计品牌，专注于皮具、私人物件与香氛。在首发系列《暗室》中，我们让同一束斜光照过六件作品，观察材料如何呈现各自的形态。</p>
    </div>
    <div className="editorial atelier-editorial">
      <img src="/images/atelier.webp" alt="工匠打磨一块黑色皮革的切边" width="1060" height="795" />
      <div className="editorial-copy">
        <p className="micro">MATERIAL &amp; FORM</p>
        <h2 className="display">A study<br /><em>in restraint.</em></h2>
        <p>小牛皮经切割后露出的边缘、耳饰表面的细磨砂、羊绒的斜纹，都是手可以读出的细节。我们以墨黑、烟棕和古金色为系列的底色，让不同材料各自呈现光泽。</p>
        <Link className="text-link" to="/collection">浏览暗室系列 <ArrowRight size={16} /></Link>
      </div>
    </div>
  </section>
}

const regions = ['中国大陆', '中国香港', '中国澳门', '中国台湾', '其他地区']

export function Checkout({ cart, onSubmit }) {
  useTitle('演示结账')
  const [region, setRegion] = useState('')
  const [error, setError] = useState(false)
  if (!cart.length) return <EmptyPage title="购物袋为空" description="选一件喜欢的作品后即可结账。" />

  return <section className="shell checkout-page">
    <Link className="back-link" to="/collection"><ArrowLeft size={15} /> 继续选购</Link>
    <h1 className="page-title">演示结账</h1>
    <p className="body-copy">这是虚构品牌的订单体验。提交后生成本机订单记录，无扣款、无发货。</p>
    <div className="checkout-layout">
      <form onSubmit={(event) => { event.preventDefault(); setError(!onSubmit(region)) }}>
        <h2>配送地区</h2>
        <label className="form-label" htmlFor="region">选择演示地区</label>
        <select id="region" className="form-control" value={region} onChange={(event) => setRegion(event.target.value)} required>
          <option value="" disabled>请选择</option>
          {regions.map((item) => <option key={item}>{item}</option>)}
        </select>
        {error && <p role="alert">订单暂时无法保存，请检查浏览器的存储权限。</p>}
        <button className="button solid" type="submit">提交演示订单 <ArrowRight size={17} /></button>
      </form>
      <div className="order-summary">
        <h2>订单明细</h2>
        <OrderLines lines={cart.map(({ id, quantity }) => ({ ...findProduct(id), quantity }))} />
        <div className="price-total"><span>总计</span><strong>{formatPrice(cartValue(cart))}</strong></div>
      </div>
    </div>
  </section>
}

function OrderLines({ lines }) {
  return <ul className="order-lines">
    {lines.map((line) => <li key={line.id}>
      <img src={imagePath(line.image)} width="64" height="64" alt="" />
      <span><strong>{line.name}</strong><small>{line.subtitle} × {line.quantity}</small></span>
      <span>{formatPrice(line.price * line.quantity)}</span>
    </li>)}
  </ul>
}

export function Orders({ orders }) {
  const { number } = useParams()
  useTitle(number ? '订单明细' : '我的订单')
  const order = orders.find((item) => item.number === number)

  if (number && !order) return <EmptyPage title="当前浏览器没有这笔订单" description="演示订单保存在下单时使用的浏览器。" />
  if (!number && !orders.length) return <EmptyPage title="还没有订单" description="你提交的演示订单会出现在这里。" />
  return <section className="shell orders-page">
    {order ? <>
      <Link className="back-link" to="/orders"><ArrowLeft size={15} /> 我的订单</Link>
      <p className="order-status"><Check size={16} /> 已保存至本机</p>
      <h1 className="page-title">演示订单已提交</h1>
      <p className="body-copy">{order.number} · {order.region} · {new Date(order.date).toLocaleDateString('zh-CN')}</p>
      <div className="order-summary">
        <OrderLines lines={order.lines} />
        <div className="price-total"><span>总计</span><strong>{formatPrice(order.total)}</strong></div>
      </div>
    </> : <>
      <h1 className="page-title">我的订单</h1>
      <ul className="order-history">
        {orders.map((item) => <li key={item.number}><Link to={'/orders/' + item.number}>
          <span><strong>{item.number}</strong><small>{new Date(item.date).toLocaleDateString('zh-CN')} · 演示订单</small></span>
          <span>{formatPrice(item.total)} <ArrowRight size={16} /></span>
        </Link></li>)}
      </ul>
    </>}
  </section>
}

function EmptyPage({ title, description }) {
  return <section className="shell empty-page"><h1 className="page-title">{title}</h1><p className="body-copy">{description}</p><Link className="button solid" to="/collection">浏览系列 <ArrowRight size={17} /></Link></section>
}

export function Missing() {
  useTitle('页面未找到')
  return <EmptyPage title="页面未找到" description="可以从暗室系列继续浏览 NOIR 的作品。" />
}
