import { useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import {
  ShoppingCart,
  Minus,
  Plus,
  Trash2,
  ExternalLink,
  Loader2,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { AccessoryUpsell } from "@/components/AccessoryUpsell";
import { CrossSellOffer } from "@/components/CrossSellOffer";
import { PreorderCheckoutNotice } from "@/components/PreorderCheckoutNotice";
import { useMarket } from "@/components/MarketProvider";
import { formatMoney, getVariantColorName, getVariantImage } from "@/lib/variantImages";
import { hasPrimaryProduct } from "@/lib/cartRules";
import { useCartStore } from "@/stores/cartStore";

export function CartDrawer() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { isDrawerOpen, setDrawerOpen } = useCartStore();
  const { market } = useMarket();
  const {
    items,
    isLoading,
    isSyncing,
    updateQuantity,
    removeItem,
    syncCart,
  } = useCartStore();


  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalPrice = items.reduce(
    (sum, item) => sum + parseFloat(item.price.amount) * item.quantity,
    0
  );

  useEffect(() => {
    if (isDrawerOpen) syncCart();
  }, [isDrawerOpen, syncCart]);

  // Close the drawer whenever the route changes (e.g. after going to /checkout)
  useEffect(() => {
    setDrawerOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname]);

  return (
    <Sheet open={isDrawerOpen} onOpenChange={setDrawerOpen}>
      <SheetContent className="w-full sm:max-w-lg flex flex-col h-full">
        <SheetHeader className="flex-shrink-0">
          <SheetTitle>Shopping Cart</SheetTitle>
          <SheetDescription>
            {totalItems === 0
              ? "Your cart is empty"
              : `${totalItems} item${totalItems !== 1 ? "s" : ""} in your cart`}
          </SheetDescription>
        </SheetHeader>
        <div className="flex flex-col flex-1 pt-6 min-h-0">
          {items.length === 0 ? (
            <div className="flex-1 flex items-center justify-center">
              <div className="text-center">
                <ShoppingCart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Your cart is empty</p>
              </div>
            </div>
          ) : (
            <>
              <div className="flex-1 overflow-y-auto pr-2 min-h-0">
                <div className="space-y-4">
                  {items.map((item) => (
                    <div key={item.variantId} className="flex gap-4 p-2">
                      <div className="w-16 h-16 bg-muted rounded-md overflow-hidden flex-shrink-0">
                        <img
                          src={
                            item.imageUrl ??
                            item.product.node.images.edges[0]?.node.url ??
                            getVariantImage(item.selectedOptions)
                          }
                          alt={item.product.node.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium truncate">
                          {item.product.node.title}
                        </h4>
                        {getVariantColorName(item.selectedOptions) && (
                          <p className="text-sm text-muted-foreground truncate">
                            {getVariantColorName(item.selectedOptions)}
                          </p>
                        )}
                        <p className="font-semibold">
                          {formatMoney(parseFloat(item.price.amount), item.price.currencyCode, market.locale)}
                        </p>
                      </div>
                      <div className="flex flex-col items-end gap-2 flex-shrink-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-6 w-6"
                          aria-label={`Remove ${item.product.node.title}`}
                          onClick={() => removeItem(item.variantId)}
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                        <div className="flex items-center gap-1">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.variantId, item.quantity - 1)}
                          >
                            <Minus className="h-3 w-3" />
                          </Button>
                          <span className="w-8 text-center text-sm">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-6 w-6"
                            onClick={() => updateQuantity(item.variantId, item.quantity + 1)}
                          >
                            <Plus className="h-3 w-3" />
                          </Button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-shrink-0 space-y-4 pt-4 border-t bg-background">
                <CrossSellOffer handles={items.map((i) => i.product.node.handle)} />
                <AccessoryUpsell handles={items.map((i) => i.product.node.handle)} />
                <PreorderCheckoutNotice handles={items.map((i) => i.product.node.handle)} />
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Total</span>
                  <span className="text-xl font-bold">{formatMoney(totalPrice, items[0]?.price.currencyCode ?? "USD", market.locale)}</span>
                </div>
                <p className="text-sm font-medium text-primary">
                  Free shipping on every order
                </p>
                <Button
                  asChild
                  className="w-full"
                  size="lg"
                  disabled={!hasPrimaryProduct(items) || isLoading || isSyncing}
                >
                  <Link to="/checkout" aria-disabled={!hasPrimaryProduct(items) || isLoading || isSyncing} onClick={(event) => {
                    if (!hasPrimaryProduct(items) || isLoading || isSyncing) event.preventDefault();
                    else setDrawerOpen(false);
                  }}>
                    {isLoading || isSyncing ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <>
                        <ExternalLink className="w-4 h-4 mr-2" />
                        Review &amp; checkout
                      </>
                    )}
                  </Link>
                </Button>
              </div>
            </>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
