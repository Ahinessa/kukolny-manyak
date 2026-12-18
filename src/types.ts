export type Priority = 'hot' | 'soon' | 'later'
export type Platform = 'ru' | 'world' | 'any'
export type Doll = {
  id: string; name: string; brand: string; year: number; era: string; series: string
  character: string; image: string; condition?: string; listingUrl?: string
  wishType?: 'series' | 'special'; isWak?: boolean; deliveryAvailable?: boolean | null; deliveryNote?: string; listingPrice?: string
}
export type WishlistItem = Doll & {
  priority: Priority; targetPrice: string; platform: Platform; note: string; purchased: boolean; createdAt: number; listingUrl?: string; condition?: string
  wishType?: 'series' | 'special'; isWak?: boolean; deliveryAvailable?: boolean | null; deliveryNote?: string
}
export type CityRequest = {
  id: string; title: string; description: string; city: string; budget: string
  author: string; date: string; status: 'open' | 'closed'
}
