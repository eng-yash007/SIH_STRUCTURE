import { Link } from "react-router-dom";
export default function Footer() {
  return (
    <footer className="bg-gradient-to-r from-emerald-950 to-slate-900 text-white p-7">
      <div className="mx-auto max-w-7xl flex flex-wrap gap-6 justify-between">
        <div>
          <strong className="text-xl">EnergyNexus</strong>
          <p className="text-emerald-100 mt-2 text-sm">
            Peer-to-peer solar exchange · Concept demo
          </p>
        </div>
        <nav className="flex flex-wrap items-center gap-5 text-sm">
          <Link to="/app/dashboard">Dashboard</Link>
          <Link to="/app/marketplace">Marketplace</Link>
          <Link to="/app/wallet">Wallet</Link>
          <Link to="/app/settings">Settings</Link>
          <Link to="/">About the project</Link>
        </nav>
      </div>
    </footer>
  );
}
