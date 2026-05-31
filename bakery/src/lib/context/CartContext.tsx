'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { Product } from '@/data/products';
import { useAuth } from '@/lib/context/AuthContext';

export interface CartItem {
  product: Product;
  quantity: number;
  note?: string;
}

export interface CheckoutFormData {
  name: string;
  phone: string;
  orderType: 'pickup' | 'delivery';
  preferredTime: string;
  cakeMessage: string;
}

interface CartContextType {
  cartItems: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  updateItemNote: (productId: string, note: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartTotal: number;
  formData: CheckoutFormData;
  updateFormData: (data: Partial<CheckoutFormData>) => void;
  getWhatsAppUrl: () => string;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

const defaultFormData: CheckoutFormData = {
  name: '',
  phone: '',
  orderType: 'pickup',
  preferredTime: '',
  cakeMessage: '',
};

const LEGACY_CART_KEY = 'vyshnavi_bakery_cart';
const LEGACY_FORM_KEY = 'vyshnavi_bakery_form';

const parseStoredCartItems = (savedCart: string | null): CartItem[] => {
  if (!savedCart) {
    return [];
  }

  try {
    const parsedCart = JSON.parse(savedCart);
    return Array.isArray(parsedCart) ? parsedCart : [];
  } catch (error) {
    console.error('Error parsing cart from localStorage', error);
    return [];
  }
};

const readStoredCartItems = (cartKey: string): CartItem[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const savedCart = window.localStorage.getItem(cartKey);
    const legacyCart = window.localStorage.getItem(LEGACY_CART_KEY);

    if (savedCart) {
      if (legacyCart) {
        window.localStorage.removeItem(LEGACY_CART_KEY);
      }

      return parseStoredCartItems(savedCart);
    }

    if (legacyCart) {
      window.localStorage.setItem(cartKey, legacyCart);
      window.localStorage.removeItem(LEGACY_CART_KEY);
      return parseStoredCartItems(legacyCart);
    }

    return [];
  } catch (error) {
    console.error('Error reading cart from localStorage', error);
    return [];
  }
};

const parseStoredFormData = (savedForm: string | null): CheckoutFormData => {
  if (!savedForm) {
    return defaultFormData;
  }

  try {
    return { ...defaultFormData, ...JSON.parse(savedForm) };
  } catch (error) {
    console.error('Error parsing form from localStorage', error);
    return defaultFormData;
  }
};

const readStoredFormData = (formKey: string): CheckoutFormData => {
  if (typeof window === 'undefined') {
    return defaultFormData;
  }

  try {
    const savedForm = window.localStorage.getItem(formKey);
    const legacyForm = window.localStorage.getItem(LEGACY_FORM_KEY);

    if (savedForm) {
      if (legacyForm) {
        window.localStorage.removeItem(LEGACY_FORM_KEY);
      }

      return parseStoredFormData(savedForm);
    }

    if (legacyForm) {
      window.localStorage.setItem(formKey, legacyForm);
      window.localStorage.removeItem(LEGACY_FORM_KEY);
      return parseStoredFormData(legacyForm);
    }

    return defaultFormData;
  } catch (error) {
    console.error('Error reading form from localStorage', error);
    return defaultFormData;
  }
};

interface CartStoreProviderProps {
  children: React.ReactNode;
  cartStorageKey: string | null;
  formStorageKey: string | null;
}

const CartStoreProvider: React.FC<CartStoreProviderProps> = ({
  children,
  cartStorageKey,
  formStorageKey,
}) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() =>
    cartStorageKey ? readStoredCartItems(cartStorageKey) : []
  );
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [formData, setFormData] = useState<CheckoutFormData>(() =>
    formStorageKey ? readStoredFormData(formStorageKey) : defaultFormData
  );

  useEffect(() => {
    if (!cartStorageKey) {
      return;
    }

    localStorage.setItem(cartStorageKey, JSON.stringify(cartItems));
  }, [cartItems, cartStorageKey]);

  useEffect(() => {
    if (!formStorageKey) {
      return;
    }

    localStorage.setItem(formStorageKey, JSON.stringify(formData));
  }, [formData, formStorageKey]);

  const addItem = (product: Product, quantity: number) => {
    if (!cartStorageKey) {
      console.warn('Cannot add item because no authenticated cart is active.');
      return;
    }

    setCartItems((prevItems) => {
      const existingItemIndex = prevItems.findIndex((item) => item.product.id === product.id);
      const validQty = Math.max(quantity, product.minOrder);

      if (existingItemIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingItemIndex].quantity += quantity;

        if (newItems[existingItemIndex].quantity < product.minOrder) {
          newItems[existingItemIndex].quantity = product.minOrder;
        }

        return newItems;
      }

      return [...prevItems, { product, quantity: validQty }];
    });
  };

  const removeItem = (productId: string) => {
    if (!cartStorageKey) {
      return;
    }

    setCartItems((prevItems) => prevItems.filter((item) => item.product.id !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (!cartStorageKey) {
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product.id === productId) {
          return { ...item, quantity: Math.max(quantity, item.product.minOrder) };
        }

        return item;
      })
    );
  };

  const updateItemNote = (productId: string, note: string) => {
    if (!cartStorageKey) {
      return;
    }

    setCartItems((prevItems) =>
      prevItems.map((item) => {
        if (item.product.id === productId) {
          return { ...item, note };
        }

        return item;
      })
    );
  };

  const clearCart = () => {
    if (!cartStorageKey) {
      return;
    }

    setCartItems([]);
  };

  const updateFormData = (data: Partial<CheckoutFormData>) => {
    if (!formStorageKey) {
      return;
    }

    setFormData((prev) => ({ ...prev, ...data }));
  };

  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const getWhatsAppUrl = () => {
    const phoneNumber = '919701372203';

    const itemsText = cartItems
      .map((item) => {
        const itemTotal = item.product.price * item.quantity;
        const itemNote = item.note?.trim();

        return [
          `- ${item.product.name} (Qty: ${item.quantity}) - Rs.${itemTotal}`,
          itemNote ? `  Note: ${itemNote}` : null,
        ]
          .filter(Boolean)
          .join('\n');
      })
      .join('\n');

    const cakesInCart = cartItems.filter((item) => item.product.category === 'Cakes');
    const prepNote =
      cakesInCart.length > 0
        ? '\n*Prep Note:* Cakes require 30 mins to 1.5 hrs depending on size.'
        : '';

    const message = `Hello Vyshnavi Bakery,

I would like to order:

${itemsText}

*Total: Rs.${cartTotal}*
${prepNote}

*Order Details:*
- Name: ${formData.name || 'Not provided'}
- Phone Number: ${formData.phone || 'Not provided'}
- Type: ${formData.orderType === 'pickup' ? 'Pickup' : 'Delivery'}
- Preferred Time: ${formData.preferredTime || 'Not provided'}
${formData.cakeMessage ? `- Cake Message: "${formData.cakeMessage}"` : ''}

Thank you!`;

    return `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addItem,
        removeItem,
        updateQuantity,
        updateItemNote,
        clearCart,
        cartCount,
        cartTotal,
        formData,
        updateFormData,
        getWhatsAppUrl,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { authUserId, authUserType } = useAuth();
  const cartStorageKey = useMemo(() => {
    if (!authUserId || !authUserType) {
      return null;
    }

    return `cart_${authUserType}_${authUserId}`;
  }, [authUserId, authUserType]);
  const formStorageKey = useMemo(() => {
    if (!authUserId || !authUserType) {
      return null;
    }

    return `order_form_${authUserType}_${authUserId}`;
  }, [authUserId, authUserType]);
  const providerKey = cartStorageKey ?? 'anonymous-cart';

  return (
    <CartStoreProvider
      key={providerKey}
      cartStorageKey={cartStorageKey}
      formStorageKey={formStorageKey}
    >
      {children}
    </CartStoreProvider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
