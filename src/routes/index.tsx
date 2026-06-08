import { createFileRoute } from "@tanstack/react-router";
import logo from "@/assets/app-logo.png";
import {
  Eye,
  Bell,
  HelpCircle,
  LogOut,
  Receipt,
  CreditCard,
  QrCode,
  Smartphone,
  Shield,
  Home,
  ArrowLeftRight,
  Wallet,
  Menu,
} from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "X Bank" },
      { name: "description", content: "X Bank - sua conta na palma da mão." },
      { property: "og:title", content: "X Bank" },
      { property: "og:description", content: "X Bank - sua conta na palma da mão." },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-slate-200 flex items-center justify-center p-4">
      <div className="w-full max-w-[400px] bg-[#005CA9] rounded-[2rem] overflow-hidden shadow-2xl relative pb-20">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 pt-6 pb-4">
          <img src={logo} alt="X Bank" width={40} height={40} className="rounded-lg" />
          <div className="flex items-center gap-4 text-white">
            <HelpCircle size={20} />
            <Bell size={20} />
            <LogOut size={20} />
          </div>
        </div>

        {/* User row */}
        <div className="px-5 flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-white font-semibold">
            B
          </div>
          <div className="text-white">
            <p className="text-sm opacity-90">Olá,</p>
            <p className="font-semibold leading-tight">Bruno</p>
          </div>
        </div>

        {/* Balance */}
        <div className="px-5 mt-5">
          <div className="flex items-center gap-2 text-white">
            <span className="text-sm">R$</span>
            <span className="text-2xl tracking-widest">••••••</span>
            <Eye size={18} className="ml-1 opacity-90" />
          </div>
          <p className="text-xs text-white/80 mt-1">
            Mostrar saldo da conta corrente
          </p>
        </div>

        {/* Card body */}
        <div className="mt-5 bg-white rounded-t-3xl px-5 pt-6 pb-6 min-h-[420px]">
          <h2 className="text-[#005CA9] font-semibold text-sm tracking-wide">
            MOVIMENTE A CONTA
          </h2>

          <div className="grid grid-cols-3 gap-3 mt-3">
            <ActionTile icon={<Receipt className="text-[#005CA9]" />} label="Receitas Pix" />
            <ActionTile icon={<CreditCard className="text-[#005CA9]" />} label="Pagar boleto" />
            <ActionTile icon={<QrCode className="text-[#F58220]" />} label="Pagar com Pix" />
          </div>

          <h2 className="text-[#005CA9] font-semibold text-sm tracking-wide mt-6">
            SERVIÇOS PARA VOCÊ
          </h2>

          <div className="grid grid-cols-3 gap-3 mt-3">
            <ActionTile icon={<Smartphone className="text-[#005CA9]" />} label="Minha conta" />
            <ActionTile icon={<Shield className="text-[#005CA9]" />} label="Seguros e capitalização" />
            <ActionTile icon={<Wallet className="text-[#005CA9]" />} label="Empréstimos" />
          </div>
        </div>

        {/* Bottom nav */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex items-center justify-around py-3">
          <NavItem icon={<Home size={20} />} label="Início" />
          <NavItem icon={<ArrowLeftRight size={20} />} label="Pix" />
          <NavItem icon={<Wallet size={20} />} label="Cartões" />
          <NavItem icon={<Menu size={20} />} label="Menu" active />
        </div>
      </div>
    </div>
  );
}

function ActionTile({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="bg-slate-50 hover:bg-slate-100 transition rounded-xl p-3 flex flex-col items-start gap-2 text-left h-24">
      <div className="w-7 h-7 flex items-center justify-center">{icon}</div>
      <span className="text-[11px] text-slate-700 leading-tight font-medium">
        {label}
      </span>
    </button>
  );
}

function NavItem({
  icon,
  label,
  active,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}) {
  return (
    <div
      className={`flex flex-col items-center gap-1 px-3 ${
        active ? "text-[#F58220]" : "text-slate-500"
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </div>
  );
}
