import { cacheLife } from "next/cache";

// Cached so pages stay static; refreshed daily so the year rolls over on its own.
export async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}
