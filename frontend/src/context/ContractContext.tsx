import { createContext, useContext, useState, type ReactNode } from "react";

interface ContractCtx {
  contractId: string;
  setContractId: (id: string) => void;
}

const Ctx = createContext<ContractCtx>({ contractId: "H3312", setContractId: () => {} });

export function ContractProvider({ children }: { children: ReactNode }) {
  const [contractId, setContractId] = useState("H3312");
  return <Ctx.Provider value={{ contractId, setContractId }}>{children}</Ctx.Provider>;
}

export function useContract() {
  return useContext(Ctx);
}
