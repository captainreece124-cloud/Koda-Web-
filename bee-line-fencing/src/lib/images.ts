// Verified live Unsplash CDN photo IDs — no placeholders.
export const IMG = {
  palisadeCloseUp: '1587780843696-044a14ea63ae', // Cast iron black yard fence
  palisadeWide: '1619322704995-5215d5f47a75', // black metal fence near green grass
  palisadeHero: '1593447335357-64f08ae11348', // black metal fence near green trees
  electric: '1728303945623-bff2332c5356', // "electric fence" warning sign
  boundaryWall: '1772723822911-1b8a967fd56b', // weathered brick wall w/ barbed wire
  wooden: '1622624583631-71d45be98418', // white wooden fence near green grass
  clearvu: '1615743112504-59cc257c7a0f', // grey metal mesh fence, clear sky
  installation: '1774279501003-7b0b87878f5b', // worker in hard hat, fence site
  aerialEstate: '1763257708545-18addc8bef6b', // aerial suburban neighborhood
} as const

export type UnsplashId = (typeof IMG)[keyof typeof IMG]

export function unsplashSrc(id: string, width: number, quality: number) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=${quality}&auto=format&fit=crop`
}

export function unsplashSrcSet(id: string) {
  return `${unsplashSrc(id, 750, 70)} 750w, ${unsplashSrc(id, 1200, 80)} 1200w`
}
