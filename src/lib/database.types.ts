export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          role: 'customer' | 'admin'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          role?: 'customer' | 'admin'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          role?: 'customer' | 'admin'
          created_at?: string
          updated_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          description: string | null
          price: number
          category: 'men' | 'women' | 'accessories'
          sizes: string[]
          colors: string[]
          stock: number
          image_url: string | null
          featured: boolean
          new_arrival: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          name: string
          description?: string | null
          price: number
          category: 'men' | 'women' | 'accessories'
          sizes?: string[]
          colors?: string[]
          stock?: number
          image_url?: string | null
          featured?: boolean
          new_arrival?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          name?: string
          description?: string | null
          price?: number
          category?: 'men' | 'women' | 'accessories'
          sizes?: string[]
          colors?: string[]
          stock?: number
          image_url?: string | null
          featured?: boolean
          new_arrival?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      orders: {
        Row: {
          id: string
          user_id: string | null
          total: number
          status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          shipping_name: string
          shipping_email: string
          shipping_address: string
          shipping_city: string
          shipping_postal_code: string
          shipping_country: string
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          user_id?: string | null
          total: number
          status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          shipping_name: string
          shipping_email: string
          shipping_address: string
          shipping_city: string
          shipping_postal_code: string
          shipping_country: string
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          user_id?: string | null
          total?: number
          status?: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled'
          shipping_name?: string
          shipping_email?: string
          shipping_address?: string
          shipping_city?: string
          shipping_postal_code?: string
          shipping_country?: string
          created_at?: string
          updated_at?: string
        }
      }
      order_items: {
        Row: {
          id: string
          order_id: string
          product_id: string | null
          quantity: number
          size: string | null
          color: string | null
          price: number
          created_at: string
        }
        Insert: {
          id?: string
          order_id: string
          product_id?: string | null
          quantity: number
          size?: string | null
          color?: string | null
          price: number
          created_at?: string
        }
        Update: {
          id?: string
          order_id?: string
          product_id?: string | null
          quantity?: number
          size?: string | null
          color?: string | null
          price?: number
          created_at?: string
        }
      }
    }
  }
}
