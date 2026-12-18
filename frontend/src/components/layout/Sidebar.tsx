import { NavLink } from "react-router-dom";
import { useConnectionStatus } from "../../api/connectionStatus";
import { useContract } from "../../context/ContractContext";
import { useGetPlans } from "../../api/plans";

const NAV = [
  { path: "/marketing",  label: "Marketing Overview" },
  { path: "/executive",  label: "Executive" },
  { path: "/plan/H3312", label: "Plan Detail", dynamic: true },
  { path: "/hedis",      label: "HEDIS Measures" },
  { path: "/simulator",  label: "Simulator" },
  { path: "/agent",      label: "Agent Execution" },
  { path: "/projector",  label: "Impact Projector" },
  { path: "/campaigns",  label: "Campaign History & ROI" },
  { path: "/alerts",     label: "Alerts & Priorities" },
  { path: "/members",    label: "Member Gap List" },
  { path: "/cahps",      label: "CAHPS Overview" },
];

export default function Sidebar() {
  const { data: status } = useConnectionStatus();
  const { contractId, setContractId } = useContract();
  const { data: plans } = useGetPlans();

  const isLive = status?.connected === true;
  const sourceLabel = isLive ? "Live Data" : "Static Data";

  return (
    <aside className="w-56 flex-shrink-0 flex flex-col h-screen bg-brand-navy border-r border-brand-border">
      {/* Brand */}
      <div className="px-4 py-5 border-b border-brand-border">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-brand-red flex items-center justify-center text-white text-sm font-bold">S</div>
          <div>
            <div className="text-white font-bold text-sm leading-none">StarPulse</div>
            <div className="text-slate-400 text-[10px]">Medicare Stars Platform</div>
          </div>
        </div>
      </div>

      {/* Connection status */}
      <div className="px-4 py-2 border-b border-brand-border flex items-center gap-2">
        <span className={`w-2 h-2 rounded-full ${isLive ? "bg-brand-teal" : "bg-brand-red animate-pulse"}`} />
        <span className="text-[11px] text-slate-400">{sourceLabel} · PY2025</span>
      </div>

      {/* Contract selector */}
      <div className="px-4 py-2 border-b border-brand-border">
        <select
          value={contractId}
          onChange={e => setContractId(e.target.value)}
          className="w-full px-2 py-1.5 rounded bg-brand-dark border border-brand-border text-white text-xs focus:outline-none"
        >
          {(plans ?? []).map(p => (
            <option key={p.contract_id} value={p.contract_id}>
              {p.contract_id} — {p.plan_name}
            </option>
          ))}
          {!plans?.length && <option value="H3312">H3312</option>}
        </select>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-2 py-3 space-y-0.5 overflow-y-auto">
        {NAV.map(({ path, label, dynamic }) => (
          <NavLink
            key={path}
            to={dynamic ? `/plan/${contractId}` : path}
            className={({ isActive }) => `ntab ${isActive ? "active" : ""}`}
          >
            <span className="truncate">{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-4 py-3 border-t border-brand-border text-[10px] text-slate-500">
        {status?.connected
          ? `Databricks · ${status.row_count ?? 0} ratings loaded`
          : status?.reason
            ? `Fallback · ${status.reason.slice(0, 40)}...`
            : "Connecting..."}
      </div>
    </aside>
  );
}
