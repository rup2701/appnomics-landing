import CatalogBrowser from "@/components/store/CatalogBrowser";
import { CATALOG } from "./catalog";

export default function JasminesStore() {
  return <CatalogBrowser catalog={CATALOG} />;
}
