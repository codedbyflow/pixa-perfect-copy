import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import logoAsset from "@/assets/x-logo.png.asset.json";
import loginLogoAsset from "@/assets/caixa-logo.png.asset.json";
import {
  Eye,
  EyeOff,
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
  Gift,
  ChevronRight,
  Send,
  ArrowLeft,
  ChevronDown,
  User,
  Share2,
  MoreVertical,
  X,
  Lock,
  Pencil,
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
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [tab, setTab] = useState<"inicio" | "extrato">("inicio");
  const [showBalance, setShowBalance] = useState(false);
  const [balance, setBalance] = useState("4.483,00");

  if (!isLoggedIn) {
    return <LoginView onLogin={() => setIsLoggedIn(true)} />;
  }

  return (
    <div className="min-h-screen bg-slate-100 flex justify-center sm:items-center sm:p-4">
      <div className="w-full sm:max-w-[420px] bg-[#005CA9] sm:rounded-[2.2rem] overflow-hidden sm:shadow-2xl relative pb-24 min-h-screen sm:min-h-0">
        {tab === "inicio" ? (
          <HomeView
            showBalance={showBalance}
            toggleBalance={() => setShowBalance((v) => !v)}
            balance={balance}
            setBalance={setBalance}
            onLogout={() => setIsLoggedIn(false)}
          />
        ) : (
          <ExtratoView
            showBalance={showBalance}
            toggleBalance={() => setShowBalance((v) => !v)}
            balance={balance}
            onBack={() => setTab("inicio")}
          />
        )}

        {/* Bottom nav */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-slate-200 flex items-center justify-around py-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))]">
          <NavItem
            icon={<Home size={20} />}
            label="Início"
            active={tab === "inicio"}
            onClick={() => setTab("inicio")}
          />
          <NavItem
            icon={<ArrowLeftRight size={20} />}
            label="Extrato"
            active={tab === "extrato"}
            onClick={() => setTab("extrato")}
          />
          <NavItem icon={<Wallet size={20} />} label="Cartões" />
          <NavItem icon={<Menu size={20} />} label="Menu" />
        </div>
      </div>
    </div>
  );
}

function LoginView({ onLogin }: { onLogin: () => void }) {
  const [step, setStep] = useState<"cpf" | "password">("cpf");
  const [cpf, setCpf] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleCpfSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cpf.replace(/\D/g, "") === "31608897850") {
      setStep("password");
      setError("");
    } else {
      setError("CPF não cadastrado");
    }
  };

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "123456") {
      onLogin();
    } else {
      setError("Senha incorreta");
    }
  };

  return (
    <div className="min-h-screen bg-white flex justify-center sm:items-center sm:p-4">
      <div className="w-full sm:max-w-[420px] bg-white sm:rounded-[2.2rem] overflow-hidden sm:shadow-2xl relative min-h-screen sm:min-h-[750px] flex flex-col text-[#005CA9]">
        {/* Fake Browser Header */}
        <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200">
          <X size={20} className="text-slate-500" />
          <div className="flex items-center gap-1.5 bg-slate-100 px-3 py-1 rounded-full text-[12px] text-slate-500 font-medium">
            <Lock size={12} />
            login.xbank.com.br
          </div>
          <div className="flex items-center gap-3">
            <Share2 size={18} className="text-slate-500" />
            <MoreVertical size={18} className="text-slate-500" />
          </div>
        </div>

        <div className="flex-1 flex flex-col items-center px-8 pt-10 pb-8">
          <div className="w-72 h-72 flex items-center justify-center mb-6 p-4">
            <img
              src={loginLogoAsset.url}
              alt="Logo"
              className="w-full h-full object-contain"
            />
          </div>

          <div className="w-full">
            <p className="text-slate-700 text-[15px] mb-8 leading-relaxed">
              {step === "cpf" 
                ? 'Informe seu CPF e clique em "Próximo" para continuar:' 
                : 'Informe sua senha de 6 dígitos:'}
            </p>

            <form onSubmit={step === "cpf" ? handleCpfSubmit : handlePasswordSubmit} className="space-y-6">
              <div className="relative border-b-2 border-[#005CA9]/30 focus-within:border-[#005CA9] transition-colors pb-1">
                <div className="flex items-center gap-3">
                  {step === "cpf" ? <User size={20} className="text-[#005CA9]/70" /> : <Lock size={20} className="text-[#005CA9]/70" />}
                  <input
                    type={step === "cpf" ? "text" : "password"}
                    placeholder={step === "cpf" ? "CPF" : "Senha"}
                    className="flex-1 bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400 py-1"
                    value={step === "cpf" ? cpf : password}
                    onChange={(e) => {
                      if (step === "cpf") {
                        const val = e.target.value.replace(/\D/g, "").slice(0, 11);
                        setCpf(val);
                      } else {
                        setPassword(e.target.value.slice(0, 6));
                      }
                      setError("");
                    }}
                    autoFocus
                  />
                </div>
              </div>

              {error && <p className="text-white bg-rose-500/80 px-3 py-1 rounded-md text-xs mt-1">{error}</p>}

              <button
                type="submit"
                className="w-full bg-[#F58220] hover:bg-[#e47719] active:scale-[0.98] transition text-white font-bold py-4 rounded-2xl shadow-lg mt-4 uppercase tracking-wider"
              >
                {step === "cpf" ? "Próximo" : "Entrar"}
              </button>
            </form>

            <div className="mt-12 text-center space-y-5">
              <p className="text-[14px] text-slate-700">
                É novo por aqui? <span className="font-bold underline decoration-[#005CA9]/40 underline-offset-4">Cadastre-se</span>
              </p>
              <div className="flex items-center justify-center gap-2 text-[#005CA9] text-[14px] font-semibold bg-slate-100 py-3 rounded-xl border border-slate-200">
                <HelpCircle size={18} />
                Preciso de ajuda
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function HomeView({
  showBalance,
  toggleBalance,
  balance,
  setBalance,
  onLogout,
}: {
  showBalance: boolean;
  toggleBalance: () => void;
  balance: string;
  setBalance: (val: string) => void;
  onLogout: () => void;
}) {
  const [editingBalance, setEditingBalance] = useState(false);
  const [editValue, setEditValue] = useState(balance);
  return (
    <>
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
            <button onClick={onLogout} aria-label="Sair">
              <LogOut size={20} />
            </button>
          </div>
        </div>

        {/* User row */}
        <div className="px-5 flex items-center gap-3 mt-1">
          <div className="w-11 h-11 rounded-full bg-white/15 ring-2 ring-white/30 flex items-center justify-center text-white font-bold">
            D
          </div>
          <div className="text-white flex-1">
            <p className="text-[13px] opacity-90 leading-tight">Olá,</p>
            <p className="font-semibold text-[17px] leading-tight">Dilma Paula</p>
            <p className="text-[11px] text-white/70 mt-0.5">Conta Social Digital • 3880 1288 9802</p>
          </div>
        </div>

        {/* Balance */}
        <div className="px-5 mt-5">
          <div className="flex items-center gap-2 text-white">
            <span className="text-sm">R$</span>
            {editingBalance ? (
              <input
                type="text"
                value={editValue}
                onChange={(e) => setEditValue(e.target.value)}
                onBlur={() => {
                  setBalance(editValue);
                  setEditingBalance(false);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    setBalance(editValue);
                    setEditingBalance(false);
                  }
                }}
                autoFocus
                className="bg-transparent border-b border-white/50 outline-none text-3xl font-light tracking-tight w-40"
              />
            ) : showBalance ? (
              <span className="text-3xl font-light tracking-tight">{balance}</span>
            ) : (
              <span className="text-3xl font-light tracking-widest">••••••</span>
            )}
            <button
              onClick={() => {
                setEditValue(balance);
                setEditingBalance(true);
              }}
              className="ml-1 p-1 rounded-full hover:bg-white/20 transition"
              aria-label="Editar saldo"
            >
              <Pencil size={16} className="opacity-90" />
            </button>
            <button
              onClick={toggleBalance}
              className="ml-1 p-1 rounded-full hover:bg-white/20 transition"
              aria-label="Mostrar/ocultar saldo"
            >
              {showBalance ? (
                <EyeOff size={18} className="opacity-90" />
              ) : (
                <Eye size={18} className="opacity-90" />
              )}
            </button>
          </div>
          <p className="text-xs text-white/80 mt-1">
            {showBalance ? "Saldo da conta corrente" : "Toque no olho para mostrar o saldo"}
          </p>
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
                <p className="text-sm font-semibold mt-1">X Elo •••• 4829</p>
              </div>
              <CreditCard size={26} className="opacity-90" />
            </div>
            <div className="mt-5 flex items-end justify-between">
              <div>
                <p className="text-[11px] opacity-80">Fatura atual</p>
                <p className="text-xl font-semibold">R$ 249,00</p>
              </div>
              <div className="text-right">
                <p className="text-[11px] opacity-80">Limite disponível</p>
                <p className="text-sm font-medium">R$ 1.501,00 / R$ 1.750,00</p>
              </div>
            </div>
          </div>

          {/* Últimas movimentações */}
          <SectionHeader title="ÚLTIMAS MOVIMENTAÇÕES" className="mt-7" action="Ver todas" />
          <div className="mt-2 divide-y divide-slate-100">
            <Transaction
              icon={<CreditCard className="text-[#005CA9]" size={18} />}
              title="Compra no débito"
              subtitle="Mercado Barbosa • Hoje"
              amount="- R$ 20,00"
            />
            <Transaction
              icon={<QrCode className="text-[#F58220]" size={18} />}
              title="Pix recebido"
              subtitle="Maria Souza • Ontem"
              amount="+ R$ 150,00"
              positive
            />
            <Transaction
              icon={<Receipt className="text-[#005CA9]" size={18} />}
              title="Pagamento boleto"
              subtitle="Energia Elétrica • 06 Jun"
              amount="- R$ 87,40"
            />
            <Transaction
              icon={<Send className="text-[#005CA9]" size={18} />}
              title="Transferência enviada"
              subtitle="João Pereira • 05 Jun"
              amount="- R$ 120,00"
            />
          </div>

          {/* Promo card */}
          <div className="mt-7 rounded-2xl bg-[#FFF4EC] border border-[#F58220]/20 p-4 flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#F58220] flex items-center justify-center text-white">
              <Gift size={20} />
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-[#003C73]">Crédito pré-aprovado</p>
              <p className="text-xs text-slate-600">Você tem R$ 2.000 disponível</p>
            </div>
            <ChevronRight className="text-[#F58220]" size={20} />
          </div>
        </div>
    </>
  );
}

type ExtratoItem = { label: string; amount: string; positive?: boolean };
type ExtratoDay = { day: string; weekday: string; items: ExtratoItem[] };

const extratoDays: ExtratoDay[] = [
  {
    day: "08",
    weekday: "seg",
    items: [
      { label: "COMPRA DEBITO - MERC BARBOSA", amount: "-R$ 20,00" },
      { label: "PAG PIX - PADARIA CENTRAL", amount: "-R$ 12,50" },
      { label: "CRED PIX - MARIA SOUZA", amount: "R$ 150,00", positive: true },
    ],
  },
  {
    day: "06",
    weekday: "sáb",
    items: [
      { label: "PAG BOLETO - ENERGIA", amount: "-R$ 87,40" },
      { label: "COMPRA DEBITO - POSTO SHELL", amount: "-R$ 110,00" },
      { label: "ENVIO TEV - JOÃO PEREIRA", amount: "-R$ 120,00" },
    ],
  },
  {
    day: "04",
    weekday: "qui",
    items: [
      { label: "COMPRA DEBITO - FARMÁCIA SP", amount: "-R$ 34,90" },
      { label: "CRED TEV - SALÁRIO", amount: "R$ 2.150,00", positive: true },
    ],
  },
  {
    day: "02",
    weekday: "ter",
    items: [
      { label: "DEB ELO - NETFLIX", amount: "-R$ 39,90" },
      { label: "COMPRA DEBITO - LOJAS AMERICANAS", amount: "-R$ 78,30" },
      { label: "CRED PIX - ANA LIMA", amount: "R$ 50,00", positive: true },
    ],
  },
];

function ExtratoView({
  showBalance,
  toggleBalance,
  balance,
  onBack,
}: {
  showBalance: boolean;
  toggleBalance: () => void;
  balance: string;
  onBack: () => void;
}) {
  return (
    <>
      {/* Header */}
      <div className="flex items-center gap-4 px-5 pt-7 pb-4 text-white">
        <button onClick={onBack} aria-label="Voltar">
          <ArrowLeft size={22} />
        </button>
        <h1 className="text-lg font-semibold">Extrato</h1>
      </div>

      {/* Balance card */}
      <div className="mx-5 rounded-xl bg-[#0070C9] border border-white/15 px-4 py-3 flex items-center gap-3">
        <button onClick={toggleBalance} className="text-white" aria-label="Mostrar/ocultar saldo">
          {showBalance ? <EyeOff size={20} /> : <Eye size={20} />}
        </button>
        <div className="flex-1 text-white">
          <p className="text-sm font-medium">
            {showBalance ? `R$ ${balance}` : "Mostrar Saldo"}
          </p>
        </div>
        <div className="text-right text-white">
          <p className="text-[11px] font-semibold">3880 1288 9802</p>
          <p className="text-[10px] opacity-80">Conta Social Digital</p>
        </div>
        <ChevronDown size={18} className="text-white/80" />
      </div>

      {/* Period tabs */}
      <div className="px-5 mt-4 flex items-center gap-2 text-white text-[12px] overflow-x-auto no-scrollbar">
        <span className="shrink-0 opacity-70">ABR/2026</span>
        <span className="shrink-0 opacity-70">MAI/2026</span>
        <span className="shrink-0 bg-black text-white rounded-full px-3 py-1 font-semibold">
          ÚLTIMOS 30 DIAS
        </span>
        <span className="shrink-0 opacity-70">FUTURO</span>
      </div>

      {/* List */}
      <div className="mt-4 bg-white rounded-t-[2rem] px-5 pt-5 pb-8">
        {extratoDays.map((d, di) => (
          <div key={di} className="flex gap-4 pb-2">
            <div className="w-9 shrink-0 flex flex-col items-center pt-1">
              <span className="text-sm font-semibold text-slate-800 leading-none">{d.day}</span>
              <span className="text-[10px] text-slate-500 mt-0.5">{d.weekday}</span>
              <div className="w-px flex-1 bg-slate-200 mt-2" />
            </div>
            <div className="flex-1 divide-y divide-slate-100">
              {d.items.map((it, ii) => (
                <div key={ii} className="flex items-center justify-between py-3">
                  <p className="text-[12px] text-slate-700 pr-3 leading-tight">{it.label}</p>
                  <p
                    className={`text-sm font-semibold whitespace-nowrap ${
                      it.positive ? "text-emerald-600" : "text-rose-600"
                    }`}
                  >
                    {it.amount}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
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
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-3 ${
        active ? "text-[#F58220]" : "text-slate-500"
      }`}
    >
      {icon}
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}
