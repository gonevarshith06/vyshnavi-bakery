'use client';

import React from 'react';
import { useCart, CartItem } from '@/lib/context/CartContext';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { ShoppingCart, Trash2, Plus, Minus, Send } from 'lucide-react';
import Image from 'next/image';

export const CartDrawer: React.FC = () => {
  const {
    cartItems,
    isCartOpen,
    setIsCartOpen,
    updateQuantity,
    updateItemNote,
    removeItem,
    cartTotal,
    cartCount,
    formData,
    updateFormData,
    getWhatsAppUrl,
    clearCart,
  } = useCart();

  const hasCakes = cartItems.some((item) => item.product.category === 'Cakes');

  const handleQtyChange = (item: CartItem, amount: number) => {
    updateQuantity(item.product.id, item.quantity + amount);
  };

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    // Open WhatsApp URL in a new tab
    const url = getWhatsAppUrl();
    window.open(url, '_blank');

    // Clear the cart and close drawer
    clearCart();
    setIsCartOpen(false);
  };

  return (
    <>
      {/* Floating Cart Button (Visible when cart has items and drawer is closed) */}
      {cartCount > 0 && !isCartOpen && (
        <Button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 right-6 z-40 h-14 w-auto rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-6 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:scale-105 flex items-center gap-2.5"
          aria-label="Open Shopping Cart"
        >
          <div className="relative">
            <ShoppingCart className="h-5 w-5" />
            <span className="absolute -top-3 -right-3 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-bold text-destructive-foreground border-2 border-primary">
              {cartCount}
            </span>
          </div>
          <span className="text-sm font-bold tracking-wide">Cart (₹{cartTotal})</span>
        </Button>
      )}

      {/* Cart Drawer */}
      <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
        <SheetContent className="w-full sm:max-w-md p-0 flex flex-col h-full bg-background border-l border-border">
          
          {/* Header */}
          <SheetHeader className="px-6 py-5 border-b border-border/80 flex-none text-left">
            <SheetTitle className="font-serif text-xl font-bold text-foreground flex items-center gap-2">
              <ShoppingCart className="h-5 w-5 text-primary" />
              <span>Your Basket</span>
            </SheetTitle>
            <SheetDescription className="text-xs text-muted-foreground mt-0.5">
              Review items and complete details for ordering via WhatsApp.
            </SheetDescription>
          </SheetHeader>

          {/* Drawer Body (Scrollable) */}
          <div className="flex-grow overflow-y-auto px-6 py-4 space-y-6">
            {cartItems.length === 0 ? (
              /* Empty State */
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                <div className="h-16 w-16 rounded-full bg-secondary/50 flex items-center justify-center text-muted-foreground">
                  <ShoppingCart className="h-8 w-8" />
                </div>
                <div className="space-y-1">
                  <h4 className="font-serif text-lg font-bold text-foreground">Your basket is empty</h4>
                  <p className="text-sm text-muted-foreground max-w-xs">
                    Browse our menu of puffs, pastries, and delicious cakes to start adding items.
                  </p>
                </div>
                <Button
                  onClick={() => setIsCartOpen(false)}
                  variant="outline"
                  className="rounded-full px-6 border-border text-foreground hover:bg-secondary/40"
                >
                  Close & Explore
                </Button>
              </div>
            ) : (
              /* Cart List & Order Details Form */
              <>
                {/* List of items */}
                <div className="space-y-3.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Items ({cartItems.length})
                  </h4>
                  <div className="space-y-3">
                    {cartItems.map((item) => (
                      <div
                        key={item.product.id}
                        className="bg-card p-3 rounded-xl border border-border/60 shadow-sm space-y-3"
                      >
                        <div className="flex items-center gap-3.5">
                        {/* Thumbnail */}
                        <div className="relative h-14 w-14 rounded-lg overflow-hidden shrink-0 bg-secondary/20">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            sizes="56px"
                            className="object-cover"
                          />
                        </div>

                        {/* Content */}
                        <div className="flex-grow min-w-0">
                          <h5 className="text-sm font-bold text-foreground truncate">
                            {item.product.name}
                          </h5>
                          <span className="text-xs text-muted-foreground mt-0.5 block">
                            ₹{item.product.price} each
                          </span>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-col items-end gap-1.5 shrink-0">
                          <div className="flex items-center space-x-1 bg-secondary/40 rounded-lg p-0.5 border border-border/20">
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleQtyChange(item, -1)}
                              disabled={item.quantity <= item.product.minOrder}
                              className="h-7 w-7 rounded-md hover:bg-background text-foreground/80 disabled:opacity-30"
                              aria-label="Decrease quantity"
                            >
                              <Minus className="h-3 w-3" />
                            </Button>
                            <span className="w-6 text-center text-xs font-bold text-foreground">
                              {item.quantity}
                            </span>
                            <Button
                              variant="ghost"
                              size="icon"
                              onClick={() => handleQtyChange(item, 1)}
                              className="h-7 w-7 rounded-md hover:bg-background text-foreground/80"
                              aria-label="Increase quantity"
                            >
                              <Plus className="h-3 w-3" />
                            </Button>
                          </div>
                          
                          <button
                            onClick={() => removeItem(item.product.id)}
                            className="text-xs text-destructive/80 hover:text-destructive flex items-center gap-1 font-medium transition-colors"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-3 w-3" />
                            <span>Remove</span>
                          </button>
                        </div>
                        </div>

                        <div className="space-y-1.5 border-t border-border/40 pt-3">
                          <Label htmlFor={`item-note-${item.product.id}`} className="text-[11px] font-bold text-foreground">
                            Item Note <span className="font-normal text-muted-foreground">(Optional)</span>
                          </Label>
                          <Textarea
                            id={`item-note-${item.product.id}`}
                            placeholder="Add a request, cake message, spice preference, or packing note"
                            value={item.note ?? ''}
                            onChange={(e) => updateItemNote(item.product.id, e.target.value)}
                            className="min-h-16 rounded-lg border-border bg-background text-xs focus:border-primary focus:ring-primary"
                            rows={2}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Subtotal summary card */}
                <div className="bg-secondary/40 p-4 rounded-xl border border-border/40">
                  <div className="flex items-center justify-between text-sm font-medium text-muted-foreground">
                    <span>Subtotal</span>
                    <span>₹{cartTotal}</span>
                  </div>
                  <div className="flex items-center justify-between text-base font-bold text-foreground mt-1.5 pt-1.5 border-t border-border/20">
                    <span>Order Total</span>
                    <span>₹{cartTotal}</span>
                  </div>
                </div>

                {/* Form Section */}
                <form id="whatsapp-order-form" onSubmit={handleCheckout} className="space-y-4 pt-2">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                    Order Details
                  </h4>
                  
                  {/* Name field (Required) */}
                  <div className="space-y-1.5">
                    <Label htmlFor="cust-name" className="text-xs font-bold text-foreground">
                      Full Name <span className="text-destructive">*</span>
                    </Label>
                    <Input
                      id="cust-name"
                      type="text"
                      required
                      placeholder="e.g. Rahul Sharma"
                      value={formData.name}
                      onChange={(e) => updateFormData({ name: e.target.value })}
                      className="rounded-xl border-border focus:ring-primary focus:border-primary text-sm"
                    />
                  </div>

                  {/* Phone field (Optional) */}
                  <div className="space-y-1.5">
                    <Label htmlFor="cust-phone" className="text-xs font-bold text-foreground">
                      Phone Number
                    </Label>
                    <Input
                      id="cust-phone"
                      type="tel"
                      placeholder="e.g. 9876543210"
                      value={formData.phone}
                      onChange={(e) => updateFormData({ phone: e.target.value })}
                      className="rounded-xl border-border focus:ring-primary focus:border-primary text-sm"
                    />
                  </div>

                  {/* Pickup vs Delivery */}
                  <div className="space-y-2">
                    <Label className="text-xs font-bold text-foreground">Order Type</Label>
                    <RadioGroup
                      defaultValue="pickup"
                      value={formData.orderType}
                      onValueChange={(val) => updateFormData({ orderType: val as 'pickup' | 'delivery' })}
                      className="flex space-x-6 mt-1"
                    >
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="pickup" id="type-pickup" className="border-border text-primary" />
                        <Label htmlFor="type-pickup" className="text-sm font-medium text-foreground cursor-pointer">
                          Store Pickup
                        </Label>
                      </div>
                      <div className="flex items-center space-x-2">
                        <RadioGroupItem value="delivery" id="type-delivery" className="border-border text-primary" />
                        <Label htmlFor="type-delivery" className="text-sm font-medium text-foreground cursor-pointer">
                          Local Delivery
                        </Label>
                      </div>
                    </RadioGroup>
                  </div>

                  {/* Preferred Pickup/Delivery Time */}
                  <div className="space-y-1.5">
                    <Label htmlFor="cust-time" className="text-xs font-bold text-foreground">
                      Preferred Time
                    </Label>
                    <Input
                      id="cust-time"
                      type="text"
                      placeholder="e.g. Today, 6:00 PM"
                      value={formData.preferredTime}
                      onChange={(e) => updateFormData({ preferredTime: e.target.value })}
                      className="rounded-xl border-border focus:ring-primary focus:border-primary text-sm"
                    />
                  </div>

                  {/* Cake Message (Shown conditionally if cakes are in cart) */}
                  {hasCakes && (
                    <div className="space-y-1.5 bg-primary/5 p-3.5 rounded-xl border border-primary/10">
                      <Label htmlFor="cust-cake-msg" className="text-xs font-bold text-primary flex items-center justify-between">
                        <span>Cake Custom Message</span>
                        <span className="text-[10px] font-normal text-muted-foreground">(Optional)</span>
                      </Label>
                      <Textarea
                        id="cust-cake-msg"
                        placeholder="Write a message to be written on the cake (e.g. 'Happy Birthday Nandu')"
                        value={formData.cakeMessage}
                        onChange={(e) => updateFormData({ cakeMessage: e.target.value })}
                        className="rounded-lg border-border focus:ring-primary focus:border-primary text-sm mt-1 bg-background"
                        rows={2}
                      />
                    </div>
                  )}
                </form>
              </>
            )}
          </div>

          {/* Drawer Footer (Sticky at bottom) */}
          {cartItems.length > 0 && (
            <div className="px-6 py-5 border-t border-border bg-card flex-none">
              <Button
                type="submit"
                form="whatsapp-order-form"
                disabled={!formData.name}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-6 rounded-xl shadow-md transition-all duration-200 flex items-center justify-center gap-2 text-base disabled:opacity-50"
              >
                <Send className="h-5 w-5" />
                <span>Order Now</span>
              </Button>
              <p className="text-[10px] text-center text-muted-foreground mt-2.5">
                This will compile your items and details and open WhatsApp to send your order.
              </p>
            </div>
          )}
          
        </SheetContent>
      </Sheet>
    </>
  );
};
export default CartDrawer;
