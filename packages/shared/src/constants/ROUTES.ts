export const FREIGHT_INDICES = ["BDI", "BCI", "BPI", "BSI"] as const;

export const MAJOR_ROUTES = {
  C5: {
    name: "C5 (West Australia → China)",
    description: "Iron ore, Capesize",
    exchange: "SGX",
  },
  C3: {
    name: "C3 (Tubarao → Qingdao)",
    description: "Iron ore, Capesize",
    exchange: "SGX",
  },
  P1A: {
    name: "P1A (Transatlantic RV)",
    description: "Grain/coal, Panamax",
    exchange: "CME",
  },
  P2A: {
    name: "P2A (Skaw-Gibraltar → Taiwan-Japan)",
    description: "Grain, Panamax",
    exchange: "SGX",
  },
  P3A: {
    name: "P3A (Pacific RV)",
    description: "Grain/coal, Panamax",
    exchange: "SGX",
  },
} as const;
