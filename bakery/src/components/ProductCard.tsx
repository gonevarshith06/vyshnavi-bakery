'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Product } from '@/data/products';
import { useCart } from '@/lib/context/CartContext';
import { Minus, Plus, ShoppingCart, Check, Clock } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface ProductCardProps {
  product: Product;
}

const leadingWeightPattern =
  /^\s*((?:\d+(?:\.\d+)?|\d+\s*\/\s*\d+)\s*(?:kg|kgs|kilograms?|gm|gms|grams?|g))\s+(.+?)\s*$/i;

const formatWeightLabel = (weight: string) =>
  weight
    .replace(/\s*\/\s*/g, '/')
    .replace(/\s+/g, ' ')
    .replace(/\b(kgs?|kilograms?)\b/gi, 'KG')
    .replace(/\b(gms?|grams?)\b/gi, 'GM')
    .replace(/\bg\b/gi, 'G')
    .trim();

const getCakeTitleDisplay = (product: Product) => {
  if (product.category !== 'Cakes') {
    return {
      name: product.name,
      weight: null,
    };
  }

  const match = product.name.match(leadingWeightPattern);

  if (!match) {
    return {
      name: product.name,
      weight: null,
    };
  }

  return {
    name: match[2],
    weight: formatWeightLabel(match[1]),
  };
};

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(product.defaultQty);
  const [isAdded, setIsAdded] = useState(false);
  const titleDisplay = getCakeTitleDisplay(product);

  const handleIncrement = () => {
    setQuantity((prev) => prev + 1);
  };

  const handleDecrement = () => {
    setQuantity((prev) => Math.max(product.minOrder, prev - 1));
  };

  const handleAddToCart = () => {
    addItem(product, quantity);
    setIsAdded(true);

    window.setTimeout(() => {
      setIsAdded(false);
    }, 2000);
  };

  return (
    <Card className="group overflow-hidden rounded-2xl border border-border/70 bg-card transition-all duration-300 hover:shadow-md hover:border-primary/20 flex flex-col h-full">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-secondary/30">
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-col gap-1.5 z-10">
          {product.minOrder > 1 && (
            <Badge className="bg-destructive/95 hover:bg-destructive text-destructive-foreground font-semibold text-[10px] sm:text-xs rounded-full px-2.5 py-0.5 border-none shadow-sm">
              Min: {product.minOrder} pcs
            </Badge>
          )}
          {product.prepTime && (
            <Badge className="bg-primary/95 hover:bg-primary text-primary-foreground font-semibold text-[10px] sm:text-xs rounded-full px-2.5 py-0.5 border-none shadow-sm flex items-center gap-1">
              <Clock className="h-3 w-3" />
              <span>{product.prepTime}</span>
            </Badge>
          )}
        </div>
      </div>

      <CardHeader className="p-4 pb-1 flex-none">
        <h3 className="font-serif text-lg font-bold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
          {titleDisplay.name}
        </h3>
        {titleDisplay.weight && (
          <p className="text-xs font-semibold text-primary/90 mt-1">
            Weight: {titleDisplay.weight}
          </p>
        )}
        <p className="text-xs text-muted-foreground font-medium uppercase tracking-wider mt-0.5">
          {product.category}
        </p>
      </CardHeader>

      <CardContent className="p-4 pt-1 flex-grow flex flex-col justify-between">
        <div className="flex items-baseline justify-between mt-2">
          <span className="text-xl font-extrabold text-foreground">Rs.{product.price}</span>
          <span className="text-xs text-muted-foreground">
            {product.minOrder > 1 ? `Rs.${product.price} each` : ''}
          </span>
        </div>

        <div className="mt-4 flex items-center justify-between bg-secondary/50 rounded-xl p-1.5 border border-border/30">
          <span className="text-xs font-semibold text-muted-foreground pl-2">Quantity:</span>
          <div className="flex items-center space-x-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleDecrement}
              disabled={quantity <= product.minOrder}
              className="h-8 w-8 rounded-lg hover:bg-background text-foreground/80 disabled:opacity-40"
              aria-label="Decrease quantity"
            >
              <Minus className="h-3.5 w-3.5" />
            </Button>
            <span className="w-8 text-center text-sm font-bold text-foreground">{quantity}</span>
            <Button
              variant="ghost"
              size="icon"
              onClick={handleIncrement}
              className="h-8 w-8 rounded-lg hover:bg-background text-foreground/80"
              aria-label="Increase quantity"
            >
              <Plus className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex-none">
        <Button
          onClick={handleAddToCart}
          className={`w-full font-semibold rounded-xl py-5 shadow-sm transition-all duration-300 flex items-center justify-center gap-2 ${
            isAdded
              ? 'bg-emerald-600 hover:bg-emerald-600 text-white'
              : 'bg-primary hover:bg-primary/90 text-primary-foreground'
          }`}
        >
          {isAdded ? (
            <>
              <Check className="h-4 w-4" />
              <span>Added to Cart</span>
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" />
              <span>Add to Cart (Rs.{product.price * quantity})</span>
            </>
          )}
        </Button>
      </CardFooter>
    </Card>
  );
};

export default ProductCard;
