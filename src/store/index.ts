import { create } from 'zustand'
import type { BookingInquiry } from '@/types'

// ─── UI Store ──────────────────────────────────────────────────────────────

interface UIState {
  mobileMenuOpen: boolean
  activeModal: string | null
  openMobileMenu: () => void
  closeMobileMenu: () => void
  toggleMobileMenu: () => void
  openModal: (id: string) => void
  closeModal: () => void
}

export const useUIStore = create<UIState>((set) => ({
  mobileMenuOpen: false,
  activeModal: null,
  openMobileMenu: () => set({ mobileMenuOpen: true }),
  closeMobileMenu: () => set({ mobileMenuOpen: false }),
  toggleMobileMenu: () =>
    set((state) => ({ mobileMenuOpen: !state.mobileMenuOpen })),
  openModal: (id) => set({ activeModal: id }),
  closeModal: () => set({ activeModal: null }),
}))

// ─── Booking Store (WhatsApp-based v1) ────────────────────────────────────

interface BookingState {
  inquiry: Partial<BookingInquiry>
  setInquiry: (data: Partial<BookingInquiry>) => void
  resetInquiry: () => void
  buildWhatsAppUrl: (message: string) => string
}

const WHATSAPP_NUMBER = '250798776416' // +250 798 776 416

export const useBookingStore = create<BookingState>((set) => ({
  inquiry: {},
  setInquiry: (data) =>
    set((state) => ({ inquiry: { ...state.inquiry, ...data } })),
  resetInquiry: () => set({ inquiry: {} }),
  buildWhatsAppUrl: (message: string) => {
    const encoded = encodeURIComponent(message)
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`
  },
}))

// ─── Future: Admin Store stub ──────────────────────────────────────────────
// When you add an admin dashboard, uncomment and extend this section.
//
// import type { AdminUser, BookingRecord } from '@/types'
//
// interface AdminState {
//   currentUser: AdminUser | null
//   bookings: BookingRecord[]
//   isAuthenticated: boolean
//   login: (user: AdminUser) => void
//   logout: () => void
//   setBookings: (bookings: BookingRecord[]) => void
//   updateBookingStatus: (id: string, status: BookingRecord['status']) => void
// }
//
// export const useAdminStore = create<AdminState>((set) => ({
//   currentUser: null,
//   bookings: [],
//   isAuthenticated: false,
//   login: (user) => set({ currentUser: user, isAuthenticated: true }),
//   logout: () => set({ currentUser: null, isAuthenticated: false }),
//   setBookings: (bookings) => set({ bookings }),
//   updateBookingStatus: (id, status) =>
//     set((state) => ({
//       bookings: state.bookings.map((b) =>
//         b.id === id ? { ...b, status } : b
//       ),
//     })),
// }))
