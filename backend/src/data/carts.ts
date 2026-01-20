export interface CartItem {
    productId: number;
    quantity: number;
}

export interface UserCart {
    username: string;
    cart: CartItem[];
}

// In-memory cart storage
export const carts: Record<string, CartItem[]> = {};
