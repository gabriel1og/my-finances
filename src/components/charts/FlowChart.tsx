'use client';

import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { formatCompact, formatMonthShort, spansYears } from '@/lib/format';
import { useMoney } from '@/lib/currency';
import type { MonthlyFlow } from '@/types/database.types';
import { tokenColor } from '@/lib/theme';

export function FlowChart({ data }: { data: MonthlyFlow[] }) {
  const money = useMoney();
  // Janela longa cruza a virada do ano: sem o ano, dois "jan" no mesmo eixo.
  const withYear = spansYears(data.map((row) => row.month));
  const rows = data.map((row) => ({
    month: formatMonthShort(row.month, withYear),
    income: Number(row.income),
    expense: Number(row.expense),
  }));

  return (
    <div className="h-[260px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={rows} barGap={4}>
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
            cursor={{ fill: tokenColor('surfaceAlt') }}
            contentStyle={{
              background: tokenColor('surface'),
              border: `1px solid ${tokenColor('border')}`,
              borderRadius: 12,
              fontSize: 12,
            }}
            labelStyle={{ color: tokenColor('textSecondary') }}
            formatter={(value: number, name) => [
              money(value),
              name === 'income' ? 'Receitas' : 'Despesas',
            ]}
          />
          <Bar dataKey="income" fill={tokenColor('income')} radius={[4, 4, 0, 0]} />
          <Bar dataKey="expense" fill={tokenColor('expense')} radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
