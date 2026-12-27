export type Offer = { units: number; rate: number };
export type Receipt = Offer & { id: string; time: string; total: number };
export function fresh() {
  return {
    version: 0,
    surplus: 12,
    seller: 0,
    buyer: 50,
    purchased: 0,
    offer: null as Offer | null,
    receipts: [] as Receipt[],
  };
}
export type Market = ReturnType<typeof fresh>;
