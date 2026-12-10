/**
 * Ícones do app, agora da Lucide (flowly · Mono). Os nomes de antes ficam como
 * apelidos para não espalhar a troca pelo código; ícones novos podem importar
 * direto de `lucide-react`.
 *
 * Padrão do Mono: traço 1.5, `currentColor`, 20px no menu e nas ações de
 * linha. `aria-hidden` porque quem os usa sempre dá o rótulo ao botão.
 */
import {
  ArrowLeftRight,
  ChartPie,
  CreditCard,
  Ellipsis,
  Landmark,
  LayoutDashboard,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Pencil,
  Repeat,
  Settings,
  Shapes,
  Sparkles,
  Telescope,
  Trash2,
  X,
  type LucideIcon,
} from 'lucide-react';

type IconProps = { className?: string };

function icon(Glyph: LucideIcon) {
  function Icon({ className }: IconProps) {
    return <Glyph size={20} strokeWidth={1.5} className={className} aria-hidden />;
  }
  Icon.displayName = Glyph.displayName;
  return Icon;
}

export const DashboardIcon = icon(LayoutDashboard);
export const TransactionsIcon = icon(ArrowLeftRight);
export const AccountsIcon = icon(Landmark);
export const CardsIcon = icon(CreditCard);
export const RecurringIcon = icon(Repeat);
export const CategoriesIcon = icon(Shapes);
export const ForecastIcon = icon(Telescope);
export const ReportsIcon = icon(ChartPie);
export const SettingsIcon = icon(Settings);
export const AssistantIcon = icon(Sparkles);
export const MenuIcon = icon(Menu);
export const CloseIcon = icon(X);
export const CollapseIcon = icon(PanelLeftClose);
export const ExpandIcon = icon(PanelLeftOpen);
export const MoreIcon = icon(Ellipsis);
export const PencilIcon = icon(Pencil);
export const TrashIcon = icon(Trash2);

export const NAV_ICONS: Record<string, (props: IconProps) => React.ReactElement> = {
  '/assistant': AssistantIcon,
  '/dashboard': DashboardIcon,
  '/transactions': TransactionsIcon,
  '/accounts': AccountsIcon,
  '/cards': CardsIcon,
  '/recurring': RecurringIcon,
  '/categories': CategoriesIcon,
  '/forecast': ForecastIcon,
  '/reports': ReportsIcon,
  '/settings': SettingsIcon,
};
