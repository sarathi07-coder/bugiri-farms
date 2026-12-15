import './styles.css'
import Lenis from 'lenis'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { powders, money, type Powder } from './data'
import { playTune, stopTune } from './flute'
gsap.registerPlugin(ScrollTrigger)

const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s)!
const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [...r.querySelectorAll<T>(s)]
const B = import.meta.env.BASE_URL
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
const jar = (p: Powder) => `${B}jars/${p.id}.webp`
const photo = (p: Powder) => `${B}field/${p.id}.webp`
const pad = (n: number) => String(n).padStart(2, '0')

/* ---------- Smooth scroll ---------- */
let lenis: Lenis | null = null
if (!calm) {
  lenis = new Lenis({ lerp: .085, anchors: true })
  lenis.on('scroll', ScrollTrigger.update)
  gsap.ticker.add(t => lenis!.raf(t * 1000)); gsap.ticker.lagSmoothing(0)
}

/* ---------- Loader: one bugiri hole per loaded jar ---------- */
const holes = $$('.loader i')
const toLoad = [...powders.map(jar), `${B}photos/hazy.webp`]
let loaded = 0
const done = () => {
  loaded++
  holes.forEach((h, i) => h.classList.toggle('is-on', loaded / toLoad.length * 6 > i + .2))
  if (loaded === toLoad.length) setTimeout(open, calm ? 0 : 450)
}
toLoad.forEach(src => { const im = new Image(); im.onload = im.onerror = done; im.src = src })
setTimeout(() => { if (loaded < toLoad.length) { loaded = toLoad.length - 1; done() } }, 6000)

let opened = false
function open() {
  if (opened) return; opened = true
  $('.loader').classList.add('is-done')
  document.body.classList.add('is-ready')
  if (calm) return
  gsap.from('.intro__title span', { yPercent: 110, opacity: 0, rotate: 4, duration: 1.4, stagger: .12, ease: 'expo.out', delay: .35 })
  gsap.from(['.intro .eyebrow', '.intro__lede', '.music', '.cue'], { y: 24, opacity: 0, duration: 1, stagger: .1, ease: 'power3.out', delay: .8 })
  gsap.from('.intro__bg img', { scale: 1.18, duration: 2.6, ease: 'power2.out' })
}

/* ---------- Intro: the hills drift and the mist thickens as you walk down ---------- */
if (!calm) {
  gsap.timeline({ scrollTrigger: { trigger: '.intro', start: 'top top', end: 'bottom top', scrub: true } })
    .to('.intro__bg img', { scale: 1.16, yPercent: 8, ease: 'none' }, 0)
    .to('.intro__copy', { yPercent: -40, opacity: 0, ease: 'none' }, 0)
    .to('.intro__mist--a', { opacity: .95, xPercent: 8, ease: 'none' }, 0)
    .to('.intro__mist--b', { opacity: .8, xPercent: -10, ease: 'none' }, 0)
}
const music = $<HTMLButtonElement>('.music')
music.addEventListener('click', () => {
  const on = music.getAttribute('aria-pressed') !== 'true'
  music.setAttribute('aria-pressed', String(on)); $('.music__label', music).textContent = on ? 'Stop the music' : 'Play the music'
  if (on) playTune(() => { music.classList.remove('is-note'); void music.offsetWidth; music.classList.add('is-note') }); else stopTune()
})
document.addEventListener('visibilitychange', () => { if (document.hidden && music.getAttribute('aria-pressed') === 'true') music.click() })

/* ---------- Hero slider (Ecodry): front jar with the next ones fanned behind ---------- */
const hero = $('.hero'), stage = $('.hero__stage'), bg = $('.hero__bg'), pills = $('.pills')
const n = powders.length
stage.innerHTML = powders.map((p, i) => `<img class="hjar" src="${jar(p)}" alt="Bugiri Farms ${p.name} powder, 100 g jar" data-i="${i}" draggable="false" />`).join('')
bg.innerHTML = powders.map(p => `<div class="hero__photo" style="background-image:url(${photo(p)})"></div>`).join('')
pills.innerHTML = powders.map((p, i) => `<button type="button" role="tab" aria-label="${p.name}" aria-selected="${i === 0}"><span></span></button>`).join('')
const jars = $$<HTMLImageElement>('.hjar', stage), photos = $$('.hero__photo', bg), pillBtns = $$<HTMLButtonElement>('button', pills)
const mobile = () => innerWidth < 760
// Where a jar sits, by how far it is from the front one (0 = front, -1 = just left the stage).
function slot(k: number) {
  const m = mobile(), s = m ? .62 : 1, b = m ? -50 : 0
  return { ...pose(k, m, s), xPercent: pose(k, m, s).xPercent + b }
}
function pose(k: number, m: boolean, s: number) {
  if (k === 0) return { xPercent: 0, yPercent: 0, scale: 1, rotate: 0, opacity: 1, zIndex: 10, filter: 'blur(0px) brightness(1)' }
  if (k === 1) return { xPercent: 52 * s, yPercent: -4, scale: .74, rotate: 7, opacity: 1, zIndex: 9, filter: 'blur(0px) brightness(.92)' }
  if (k === 2) return { xPercent: 92 * s, yPercent: -7, scale: .58, rotate: 12, opacity: m ? 0 : .95, zIndex: 8, filter: 'blur(1px) brightness(.85)' }
  if (k === n - 1) return { xPercent: -120, yPercent: 10, scale: .9, rotate: -18, opacity: 0, zIndex: 11, filter: 'blur(4px) brightness(1)' }
  return { xPercent: 120 * s, yPercent: -9, scale: .46, rotate: 16, opacity: 0, zIndex: 7, filter: 'blur(2px) brightness(.8)' }
}
let cur = 0, busy: gsap.core.Timeline | null = null
function splitWords(el: HTMLElement, text: string) {
  el.setAttribute('aria-label', text)
  el.innerHTML = text.split(' ').map(w => `<span class="w" aria-hidden="true"><span>${w}</span></span>`).join(' ')
}
function paint(i: number, first = false) {
  const p = powders[i], prev = cur, dir = first ? 1 : ((i - prev + n) % n <= n / 2 ? 1 : -1)
  cur = i
  pillBtns.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)))
  $('.hero__count b').textContent = pad(i + 1)
  const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' } })
  busy?.progress(1); busy = tl
  const d = first || calm ? 0 : 1
  // Colours of the label run through the whole section.
  tl.to(hero, { '--tone': p.tone, '--soft': p.soft, '--glow': p.glow, duration: .9 * d }, 0)
  photos.forEach((ph, k) => tl.to(ph, { opacity: k === i ? 1 : 0, scale: k === i ? 1.08 : 1.18, duration: 1.2 * d }, 0))
  jars.forEach((j, k) => {
    const off = (k - i + n) % n, to = slot(off)
    // Going back: the incoming jar comes in from the left instead of out of the stack.
    if (!first && dir < 0 && off === 0) tl.set(j, slot(n - 1), 0)
    tl.to(j, { ...to, duration: 1.05 * d, ease: 'power3.inOut' }, off === 0 ? .08 * d : 0)
  })
  const kicker = $('.hero__kicker'), title = $('.hero__title'), line = $('.hero__line'), price = $('.hero__price')
  const fill = () => {
    kicker.textContent = `${p.name} powder · 100 g`
    splitWords(title, p.title); line.textContent = p.line; price.textContent = money(p.price)
    $<HTMLAnchorElement>('.hero__shop').onclick = e => { e.preventDefault(); openSheet(p) }
  }
  if (first || calm) { fill(); return }
  tl.to(['.hero__title .w > span'], { yPercent: -110 * dir, duration: .4, stagger: .03, ease: 'power2.in' }, 0)
    .to([kicker, line, price], { opacity: 0, y: -10, duration: .3, ease: 'power2.in' }, 0)
    .add(fill, .45)
    .fromTo('.hero__title .w > span', { yPercent: 110 * dir }, { yPercent: 0, duration: .8, stagger: .05, ease: 'expo.out', immediateRender: false }, .47)
    .fromTo([kicker, line, price], { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .6, stagger: .06, ease: 'power3.out', immediateRender: false }, .55)
}
const go = (i: number) => { if (i !== cur) { paint((i + n) % n); restart() } }
paint(0, true)
$$<HTMLButtonElement>('.arrow').forEach(b => b.addEventListener('click', () => go(cur + Number(b.dataset.dir))))
pillBtns.forEach((b, k) => b.addEventListener('click', () => go(k)))
jars.forEach((j, k) => j.addEventListener('click', () => go(k)))
hero.addEventListener('keydown', e => { if (e.key === 'ArrowRight') go(cur + 1); if (e.key === 'ArrowLeft') go(cur - 1) })
let sx = 0
stage.addEventListener('pointerdown', e => { sx = e.clientX })
stage.addEventListener('pointerup', e => { const dx = e.clientX - sx; if (Math.abs(dx) > 40) go(cur + (dx < 0 ? 1 : -1)) })
// Autoplay, paused while the visitor is on it or it is off screen.
const AUTO = 5500
let timer = 0, held = false, seen = false
const restart = () => { clearTimeout(timer); hero.classList.remove('is-run'); if (!calm && !held && seen) { void hero.offsetWidth; hero.classList.add('is-run'); timer = window.setTimeout(() => go(cur + 1), AUTO) } }
if (calm) hero.classList.add('is-calm')
const hold = (v: boolean) => { held = v; restart() }
hero.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') hold(true) })
hero.addEventListener('pointerleave', () => hold(false))
hero.addEventListener('focusin', () => hold(true))
hero.addEventListener('focusout', e => { if (!hero.contains(e.relatedTarget as Node)) hold(false) })
new IntersectionObserver(([e]) => { seen = e.isIntersecting; restart() }, { threshold: .4 }).observe(hero)
// The jar tilts a little towards the pointer.
if (!calm) hero.addEventListener('pointermove', e => {
  const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5
  gsap.to(stage, { rotateY: x * 10, rotateX: -y * 6, duration: .8, ease: 'power2.out' })
  gsap.to('.hero__sun', { x: x * 40, y: y * 30, duration: 1.2, ease: 'power2.out' })
})
addEventListener('resize', () => jars.forEach((j, k) => gsap.set(j, slot((k - cur + n) % n))))

/* ---------- Grid and product sheet ---------- */
$('.grid').innerHTML = powders.map(p => `
  <article class="card" style="--tone:${p.tone};--soft:${p.soft};--glow:${p.glow}">
    <button type="button" class="card__btn" data-id="${p.id}" aria-label="${p.name} powder, ${money(p.price)}. See details">
      <span class="card__img"><img class="card__photo" src="${photo(p)}" alt="" loading="lazy" /><img class="card__jar" src="${jar(p)}" alt="" loading="lazy" /></span>
      <span class="card__body"><span class="card__name">${p.name} powder</span><span class="card__note">${p.title}</span><span class="card__price">${money(p.price)} <small>/ 100 g</small></span></span>
    </button>
  </article>`).join('')
const sheet = $<HTMLDialogElement>('.sheet')
function openSheet(p: Powder) {
  sheet.style.setProperty('--tone', p.tone); sheet.style.setProperty('--soft', p.soft)
  const img = $<HTMLImageElement>('.sheet__img img', sheet); img.src = photo(p); img.alt = `Bugiri Farms ${p.name} powder jar with fresh ${p.name.toLowerCase()} on a farm table`
  $('#sheet-h').textContent = `${p.name} powder`; $('.sheet__text', sheet).textContent = p.text
  $('.sheet__uses', sheet).innerHTML = p.uses.map(u => `<li>${u}</li>`).join('')
  $('.sheet__price', sheet).textContent = `${money(p.price)} · 100 g`
  sheet.showModal(); lenis?.stop()
  if (!calm) gsap.fromTo(sheet, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: .6, ease: 'expo.out' })
}
sheet.addEventListener('close', () => lenis?.start())
$('.sheet__x', sheet).addEventListener('click', () => sheet.close())
sheet.addEventListener('click', e => { if (e.target === sheet) sheet.close() })
$('.sheet .btn', sheet).addEventListener('click', () => sheet.close())
$$<HTMLButtonElement>('.card__btn').forEach(b => b.addEventListener('click', () => openSheet(powders.find(p => p.id === b.dataset.id)!)))

/* ---------- From the field: a pinned row you walk sideways ---------- */
$('.field__track').innerHTML = powders.map((p, i) => `
  <figure class="shot"><img src="${photo(p)}" alt="${p.name} powder jar on a wooden farm table, with fresh ${p.name.toLowerCase()} beside it" loading="lazy" />
  <figcaption><span>${pad(i + 1)}</span>${p.name}</figcaption></figure>`).join('')
const mm = gsap.matchMedia()
mm.add({ wide: '(min-width: 900px) and (prefers-reduced-motion: no-preference)' }, () => {
  const track = $('.field__track')
  const dist = () => track.scrollWidth - innerWidth + 64
  const tw = gsap.to(track, { x: () => -dist(), ease: 'none', scrollTrigger: { trigger: '.field', start: 'top top', end: () => `+=${dist()}`, pin: '.field__pin', scrub: .6, invalidateOnRefresh: true } })
  $$('.shot img').forEach(img => gsap.fromTo(img, { xPercent: -8 }, { xPercent: 8, ease: 'none', scrollTrigger: { trigger: img.parentElement!, containerAnimation: tw, start: 'left right', end: 'right left', scrub: true } }))
})

/* ---------- Reveals ---------- */
if (!calm) {
  const reveal = '.use .eyebrow, .use .h2, .steps li, .head > *, .card, .promise .h2, .promise li, .story__copy > *, .visit__card'
  gsap.set(reveal, { opacity: 0, y: 34 })
  ScrollTrigger.batch(reveal, { start: 'top 88%', once: true, onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: .9, stagger: .08, ease: 'power3.out' }) })
  gsap.fromTo('.story__img img', { yPercent: -8, scale: 1.12 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.story', start: 'top bottom', end: 'bottom top', scrub: true } })
  gsap.fromTo('.visit__bg', { yPercent: -10 }, { yPercent: 10, ease: 'none', scrollTrigger: { trigger: '.visit', start: 'top bottom', end: 'bottom top', scrub: true } })
}

/* ---------- Nav turns solid once you leave the intro ---------- */
ScrollTrigger.create({ start: () => innerHeight * .8, onToggle: s => document.body.classList.toggle('is-scrolled', s.isActive) })
addEventListener('load', () => ScrollTrigger.refresh())
