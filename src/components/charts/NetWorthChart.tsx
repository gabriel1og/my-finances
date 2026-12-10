'use client';

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useMoney } from '@/lib/currency';
import { formatCompact, formatMonthLabel } from '@/lib/format';
import type { NetWorthPoint } from '@/types/database.types';
import { tokenColor } from '@/lib/theme';

export function NetWorthChart({ data }: { data: NetWorthPoint[] }) {
  const money = useMoney();

  const rows = data.map((point) => ({
    month: formatMonthLabel(point.month),
    net: Number(point.net_worth),
  }));

  return (
    <div className="h-[220px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={rows}>
          <defs>
            <linearGradient id="netWorthFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={tokenColor('accent')} stopOpacity={0.18} />
              <stop offset="100%" stopColor={tokenColor('accent')} stopOpacity={0} />
            </linearGradient>
          </defs>

          <CartesianGrid stroke={tokenColor('border')} vertical={false} />
          <XAxis
            dataKey="month"
            stroke={tokenColor('textMuted')}
            tickLine={false}
            axisLine={false}
            tick={{ fill: tokenColor('textSecondary'), fontSize: 11 }}
          />
          <YAxis
            stroke={tokenColor('textMuted')}
            tickLine={false}
            axisLine={false}
            width={52}
            tickFormatter={formatCompact}
            tick={{ fill: tokenColor('textSecondary'), fontSize: 11 }}
          />
          <Tooltip
            cursor={{ stroke: tokenColor('borderHover') }}
            contentStyle={{
              background: tokenColor('surface'),
              border: `1px solid ${tokenColor('border')}`,
              borderRadius: 12,
              fontSize: 12,
            }}
            labelStyle={{ color: tokenColor('textSecondary') }}
            formatter={(value: number) => [money(value), 'Saldo acumulado']}
          />
          <Area
            type="monotone"
            dataKey="net"
            stroke={tokenColor('accent')}
            strokeWidth={2}
            fill="url(#netWorthFill)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
