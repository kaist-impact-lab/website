const viewer = document.querySelector('#photo-viewer')
const viewerImage = viewer.querySelector('.viewer-image')
const viewerTitle = viewer.querySelector('#viewer-title')
const viewerCaption = viewer.querySelector('.viewer-caption')
const viewerCount = viewer.querySelector('.viewer-count')
const previous = viewer.querySelector('[data-previous]')
const next = viewer.querySelector('[data-next]')

let activePhotos = []
let activeIndex = 0
let opener

function showPhoto(index) {
  activeIndex = (index + activePhotos.length) % activePhotos.length
  const photo = activePhotos[activeIndex]
  viewerImage.src = photo.href
  viewerImage.alt = photo.querySelector('img').alt
  viewerCount.textContent = `${activeIndex + 1} of ${activePhotos.length}`
}

document.querySelectorAll('.photo').forEach((link) => {
  link.addEventListener('click', (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !viewer.showModal) return
    event.preventDefault()
    const card = link.closest('.event-card')
    activePhotos = Array.from(card.querySelectorAll('.photo'))
    opener = link
    viewerTitle.textContent = card.querySelector('h3').textContent
    viewerCaption.textContent = card.querySelector('.event-copy p').textContent
    previous.hidden = next.hidden = activePhotos.length < 2
    showPhoto(activePhotos.indexOf(link))
    viewer.showModal()
  })
})

previous.addEventListener('click', () => showPhoto(activeIndex - 1))
next.addEventListener('click', () => showPhoto(activeIndex + 1))
viewer.querySelector('[data-close]').addEventListener('click', () => viewer.close())
viewer.addEventListener('click', (event) => {
  if (event.target === viewer) viewer.close()
})
viewer.addEventListener('keydown', (event) => {
  if (activePhotos.length < 2) return
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault()
    showPhoto(activeIndex + (event.key === 'ArrowRight' ? 1 : -1))
  }
})
viewer.addEventListener('close', () => {
  viewerImage.removeAttribute('src')
  if (opener) opener.focus({ preventScroll: true })
})

const yearNav = document.querySelector('.year-nav')
const yearLinks = Array.from(yearNav.querySelectorAll('a'))
const yearSections = yearLinks.map((link) => document.querySelector(link.getAttribute('href')))

function updateCurrentYear() {
  const threshold = yearNav.getBoundingClientRect().bottom + Math.min(window.innerHeight * .2, 180)
  const currentIndex = yearSections.reduce((visible, section, index) => {
    return section.getBoundingClientRect().top <= threshold ? index : visible
  }, 0)
  yearLinks.forEach((link, index) => {
    if (index === currentIndex) link.setAttribute('aria-current', 'location')
    else link.removeAttribute('aria-current')
  })
}

document.addEventListener('scroll', updateCurrentYear, { passive: true })
window.addEventListener('resize', updateCurrentYear)
updateCurrentYear()
