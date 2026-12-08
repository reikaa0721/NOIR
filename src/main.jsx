import React, { useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Heart, Menu, ReceiptText, Search, ShoppingBag } from 'lucide-react'
import '@fontsource/instrument-serif/latin-400.css'
import '@fontsource/instrument-serif/latin-400-italic.css'
import '@fontsource-variable/inter'
import { Collection, Product, Atelier, Missing, Orders, Checkout } from './pages'
import { Panel, CartContents, SearchContents, SavedContents } from './shopping'
import { findProduct } from './catalog'
import { cartValue, changeQuantity, readStore, writeStore } from './store'
import './styles.css'

function Brand({ footer = false }) {
  return <Link to="/" className={footer ? 'footer-mark' : 'brand-mark'} aria-label="NOIR 首页">NOIR<span>.</span></Link>
}

function Home({ saved, toggleSaved }) {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <picture>
        <source media="(max-width: 640px)" srcSet="/images/hero-mobile.webp" />
        <img src="/images/hero.webp" alt="光线照在石台上的黑色 Arc 01 手提包" fetchPriority="high" width="1536" height="1024" />
      </picture>
      <div className="hero-shade" />
      <div className="hero-inner">
        <p className="micro hero-label"><span /> CHAPTER 01 &nbsp; / &nbsp; FALL–WINTER</p>
        <h1 id="hero-title" className="display">Form in<br /><em>Shadow.</em></h1>
        <p className="hero-copy">暗室系列 · 在明暗之间，窥见形态。</p>
        <Link to="/collection" className="button hero-button">探索系列 <ArrowUpRight size={17} /></Link>
      </div>
      <Link to="/product/arc-01" className="hero-caption"><span>THE ARC 01</span><ArrowUpRight size={14} /></Link>
    </section>
    <Collection embedded saved={saved} toggleSaved={toggleSaved} />
    <section className="editorial">
      <img src="/images/atelier.webp" alt="工匠在工作台上打磨黑色皮革切边" width="1060" height="795" loading="lazy" />
      <div className="editorial-copy">
        <p className="micro">THE NOIR ATELIER</p>
        <h2 className="display">A study<br /><em>in restraint.</em></h2>
        <p>我们从一道线开始。皮革的切面、金属的弧度，以及光落下时显露的纹理，决定物件的形态。</p>
        <Link className="text-link" to="/atelier">走进工坊 <ArrowRight size={16} /></Link>
      </div>
    </section>
  </>
}

function App() {
  const [store, setStore] = useState(readStore)
  const [panel, setPanel] = useState(null)
  const [storageError, setStorageError] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const count = store.cart.reduce((total, line) => total + line.quantity, 0)

  useEffect(() => {
    try {
      writeStore(store)
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [store])

  useEffect(() => {
    if (location.hash) {
      document.getElementById(location.hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo(0, 0)
    }
  }, [location.pathname, location.hash])

  function toggleSaved(id) {
    setStore((current) => ({
      ...current,
      saved: current.saved.includes(id) ? current.saved.filter((item) => item !== id) : [...current.saved, id],
    }))
  }

  function updateCart(id, quantity) {
    setStore((current) => ({ ...current, cart: changeQuantity(current.cart, id, quantity) }))
  }

  function addProduct(id) {
    setStore((current) => {
      const quantity = current.cart.find((line) => line.id === id)?.quantity ?? 0
      return { ...current, cart: changeQuantity(current.cart, id, quantity + 1) }
    })
    setPanel('cart')
  }

  function placeOrder(region) {
    if (!store.cart.length) return
    const order = {
      number: 'NOIR-' + crypto.randomUUID().slice(0, 8).toUpperCase(),
      date: new Date().toISOString(),
      region,
      total: cartValue(store.cart),
      lines: store.cart.map(({ id, quantity }) => {
        const { name, subtitle, image, price } = findProduct(id)
        return { id, quantity, name, subtitle, image, price }
      }),
    }
    const next = { ...store, cart: [], orders: [order, ...store.orders] }
    try {
      writeStore(next)
    } catch {
      setStorageError(true)
      return false
    }
    setStore(next)
    navigate('/orders/' + order.number, { replace: true })
    return true
  }

  const close = () => setPanel(null)
  const openProduct = (id) => {
    close()
    navigate('/product/' + id)
  }
  const shopping = { saved: store.saved, toggleSaved }
  const panelTitles = { cart: '购物袋', search: '搜索 NOIR', saved: '收藏', menu: '导航' }

  return <>
    <a className="skip-link" href="#main">跳至主要内容</a>
    <header className="site-header">
      <div className="header-inner">
        <button className="icon-button mobile-menu" aria-label="打开导航" onClick={() => setPanel('menu')}><Menu size={22} /></button>
        <Brand />
        <nav className="primary-nav" aria-label="主导航">
          <NavLink to="/collection">系列</NavLink>
          <NavLink to="/atelier">品牌工坊</NavLink>
        </nav>
        <div className="header-actions">
          <button className="icon-button" aria-label="搜索" onClick={() => setPanel('search')}><Search size={20} /></button>
          <button className="icon-button header-saved" aria-label="收藏" onClick={() => setPanel('saved')}><Heart size={20} /></button>
          <button className="icon-button bag-button" aria-label={'购物袋，' + count + ' 件商品'} onClick={() => setPanel('cart')}><ShoppingBag size={19} /><span>{count}</span></button>
        </div>
      </div>
    </header>
    {storageError && <div className="storage-message" role="alert">浏览器存储不可用。允许站点存储后可保存购物数据和订单。</div>}
    <main id="main" tabIndex="-1">
      <Routes>
        <Route path="/" element={<Home {...shopping} />} />
        <Route path="/collection" element={<Collection {...shopping} />} />
        <Route path="/product/:id" element={<Product {...shopping} onAdd={addProduct} cart={store.cart} />} />
        <Route path="/atelier" element={<Atelier />} />
        <Route path="/checkout" element={<Checkout cart={store.cart} onSubmit={placeOrder} />} />
        <Route path="/orders/:number?" element={<Orders orders={store.orders} />} />
        <Route path="*" element={<Missing />} />
      </Routes>
    </main>
    <footer className="site-footer">
      <div className="footer-content">
        <div><Brand footer /><p>独立设计 · 皮具、配饰与香氛</p></div>
        <div className="footer-links">
          <Link to="/collection">浏览系列</Link>
          <Link to="/atelier">品牌工坊</Link>
          <button onClick={() => setPanel('saved')}>我的收藏</button>
          <Link to="/orders">我的订单</Link>
        </div>
        <p className="footer-note">© {new Date().getFullYear()} NOIR<br />虚构品牌与购物体验</p>
      </div>
    </footer>
    {panel && <Panel name={panel} title={panelTitles[panel]} onClose={close}>
      {panel === 'cart' && <CartContents cart={store.cart} onQuantity={updateCart} onClose={close} onProduct={openProduct} />}
      {panel === 'search' && <SearchContents onProduct={openProduct} />}
      {panel === 'saved' && <SavedContents saved={store.saved} onProduct={openProduct} onToggle={toggleSaved} onClose={close} />}
      {panel === 'menu' && <nav className="mobile-navigation" aria-label="移动端导航">
        <Link to="/collection" onClick={close}>系列 <ArrowUpRight size={18} /></Link>
        <Link to="/atelier" onClick={close}>品牌工坊 <ArrowUpRight size={18} /></Link>
        <button onClick={() => setPanel('saved')}>我的收藏 <Heart size={18} /></button>
        <Link to="/orders" onClick={close}>我的订单 <ReceiptText size={18} /></Link>
      </nav>}
    </Panel>}
  </>
}

createRoot(document.getElementById('root')).render(<BrowserRouter><App /></BrowserRouter>)
