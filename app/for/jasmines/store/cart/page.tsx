import CartView from "@/components/store/CartView";
import { CATALOG } from "../catalog";
import { STORE_HOME } from "../layout";

export const metadata = { title: "Your cart | Fresh Jasmines sample store" };

export default function JasminesCart() {
  return (
    <CartView
      home={STORE_HOME}
      currency={CATALOG.currency}
      checkoutNote="Checkout is turned off in this sample. In your store this button goes to payment, with delivery or pickup."
    />
  );
}
