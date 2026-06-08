import { createFileRoute } from "@tanstack/react-router";
import logoAsset from "@/assets/x-logo.png.asset.json";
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
  PiggyBank,
  TrendingUp,
  FileText,
  Gift,
  ChevronRight,
  Plus,
  Send,
  Download,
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
  const today = new Date();
  const dateStr = today.toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "2-digit",
    month: "long",
  });
  const formattedDate = dateStr.charAt(0).toUpperCase() + dateStr.slice(1);

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center sm:items-center sm:p-4">
      <div className="w-full sm:max-w-[420px] bg-[#005CA9] sm:rounded-[2.2rem] overflow-hidden sm:shadow-2xl relative pb-24 min-h-screen sm:min-h-0">
        {/* Top bar */}
        <div className="flex items-center justify-between px-5 pt-7 pb-3">
          <img
            src={logoAsset.url}
            alt="X Bank"
            width={44}
            height={44}
            className="rounded-xl shadow-md"
          />
          <div className="flex items-center gap-5 text-white">
            <HelpCircle size={20} />
            <div className="relative">
              <Bell size={20} />
              <span className="absolute -top-1 -right-1 w-2 h-2 bg-[#F58220] rounded-full" />
            </div>
            <LogOut size={20} />
          </div>
        </div>

        {/* User row */}
        <div className="px-5 flex items-center gap-3 mt-1">
          <div className="w-11 h-11 rounded-full bg-white/15 ring-2 ring-white/30 flex items-center justify-center text-white font-bold">
            B
          </div>
          <div className="text-white flex-1">
            <p className="text-[13px] opacity-90 leading-tight">Olá,</p>
            <p className="font-semibold text-[17px] leading-tight">Bruno Silva</p>
            <p className="text-[11px] text-white/70 mt-0.5">{formattedDate}</p>
          </div>
        </div>

        {/* Balance */}
        <div className="px-5 mt-5">
          <div className="flex items-center gap-2 text-white">
            <span className="text-sm">R$</span>
            <span className="text-3xl font-light tracking-widest">••••••</span>
            <Eye size={18} className="ml-1 opacity-90" />
          </div>
          <p className="text-xs text-white/80 mt-1">
            Mostrar saldo da conta corrente
          </p>

          {/* Quick chips */}
          <div className="flex gap-2 mt-4 overflow-x-auto no-scrollbar">
            <Chip icon={<Plus size={14} />} label="Depositar" />
            <Chip icon={<Send size={14} />} label="Transferir" />
            <Chip icon={<Download size={14} />} label="Extrato" />
            <Chip icon={<FileText size={14} />} label="Comprovantes" />
          </div>
        </div>

        {/* Card body */}
        <div className="mt-6 bg-white rounded-t-[2rem] px-5 pt-6 pb-8">
          {/* Movimente a conta */}
          <SectionHeader title="MOVIMENTE A CONTA" />
          <div className="grid grid-cols-3 gap-3 mt-3">
            <ActionTile icon={<Receipt className="text-[#005CA9]" size={22} />} label="Receber Pix" />
            <ActionTile icon={<CreditCard className="text-[#005CA9]" size={22} />} label="Pagar boleto" />
            <ActionTile icon={<QrCode className="text-[#F58220]" size={22} />} label="Pagar com Pix" />
          </div>

          {/* Serviços */}
          <SectionHeader title="SERVIÇOS PARA VOCÊ" className="mt-7" />
          <div className="grid grid-cols-3 gap-3 mt-3">
            <ActionTile icon={<Smartphone className="text-[#005CA9]" size={22} />} label="Minha conta" />
            <ActionTile icon={<Shield className="text-[#005CA9]" size={22} />} label="Seguros" />
            <ActionTile icon={<Wallet className="text-[#005CA9]" size={22} />} label="Empréstimos" />
            <ActionTile icon={<PiggyBank className="text-[#005CA9]" size={22} />} label="Poupança" />
            <ActionTile icon={<TrendingUp className="text-[#005CA9]" size={22} />} label="Investimentos" />
            <ActionTile icon={<Gift className="text-[#F58220]" size={22} />} label="Benefícios" />
          </div>

          {/* Cartões */}
          <SectionHeader title="MEUS CARTÕES" className="mt-7" />
          <div className="mt-3 rounded-2xl p-4 bg-gradient-to-br from-[#005CA9] to-[#003C73] text-white shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-wider opacity-80">Cartão de Crédito</p>
                <p className="text-sm font-semibold mt-1">X Black •••• 4829</p>
              </div>
              <CreditCard size={26} className="opacity-90" />
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-[11px] opacity-80">Fatura atual</p>
                <p className="text-xl font-semibold">R$ 1.247,90</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] opacity-80">Limite disponível</p>
                <p className="text-sm font-medium">R$ 8.752,10</p>
              </div>
            </div>
          </div>

          {/* Últimas movimentações */}
          <SectionHeader title="ÚLTIMAS MOVIMENTAÇÕES" className="mt-7" action="Ver todas" />
          <div className="mt-2 divide-y divide-slate-100">
            <Transaction
              icon={<QrCode className="text-[#F58220]" size={18} />}
              title="Pix recebido"
              subtitle="Maria Souza • Hoje 09:42"
              amount="+ R$ 250,00"
              positive
            />
            <Transaction
              icon={<Receipt className="text-[#005CA9]" size={18} />}
              title="Pagamento boleto"
              subtitle="Energia • Ontem"
              amount="- R$ 187,45"
            />
            <Transaction
              icon={<CreditCard className="text-[#005CA9]" size={18} />}
              title="Compra no crédito"
              subtitle="Supermercado XYZ • 06 Jun"
              amount="- R$ 432,10"
            />
            <Transaction
              icon={<Send className="text-[#005CA9]" size={18} />}
              title="Transferência enviada"
              subtitle="João Pereira • 05 Jun"
              amount="- R$ 600,00"
            />
          </div>

          {/* Promo card */}
          <div className="mt-7 rounded-2xl bg-[#FFF4EC] border border-[#F58220]/20 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F58220] flex items-center justify-center text-white">
              <Gift size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#003C73]">Crédito pré-aprovado</p>
              <p className="text-xs text-slate-600">Você tem R$ 5.000 disponível</p>
            </div>
            <ChevronRight className="text-[#F58220]" size={20} />
          </div>
        </div>

        {/* Bottom nav */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex items-center justify-around py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
          <NavItem icon={<Home size={20} />} label="Início" active />
          <NavItem icon={<ArrowLeftRight size={20} />} label="Pix" />
          <NavItem icon={<Wallet size={20} />} label="Cartões" />
          <NavItem icon={<Menu size={20} />} label="Menu" />
        </div>
      </div>
    </div>
  );
}

function SectionHeader({
  title,
  className = "",
  action,
}: {
  title: string;
  className?: string;
  action?: string;
}) {
  return (
    <div className={`flex items-center justify-between ${className}`}>
      <h2 className="text-[#005CA9] font-semibold text-[13px] tracking-wider">
        {title}
      </h2>
      {action && (
        <button className="text-[12px] text-[#F58220] font-medium">{action}</button>
      )}
    </div>
  );
}

function Chip({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="shrink-0 flex items-center gap-1.5 bg-white/15 hover:bg-white/25 transition text-white text-xs font-medium rounded-full px-3 py-1.5 backdrop-blur">
      {icon}
      {label}
    </button>
  );
}

function Transaction({
  icon,
  title,
  subtitle,
  amount,
  positive,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  amount: string;
  positive?: boolean;
}) {
  return (
    <div className="flex items-center gap-3 py-3">
      <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-800 truncate">{title}</p>
        <p className="text-[11px] text-slate-500 truncate">{subtitle}</p>
      </div>
      <p
        className={`text-sm font-semibold ${
          positive ? "text-emerald-600" : "text-slate-800"
        }`}
      >
        {amount}
      </p>
    </div>
  );
}

function ActionTile({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <button className="bg-slate-50 hover:bg-slate-100 active:scale-[0.98] transition rounded-2xl p-3 flex flex-col items-start gap-2 text-left h-[88px] border border-slate-100">
      <div className="w-8 h-8 rounded-lg bg-white flex items-center justify-center shadow-sm">
        {icon}
      </div>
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
    <button
      className={`flex flex-col items-center gap-1 px-3 ${
        active ? "text-[#F58220]" : "text-slate-500"
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
