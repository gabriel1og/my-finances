'use client';

import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { useMoney } from '@/lib/currency';
import type { CategorySpending } from '@/types/database.types';
import { tokenColor } from '@/lib/theme';

/**
 * Donut da composição de despesas. Só entram categorias com gasto — fatia de
 * valor zero é ruído, não informação.
 */
export function ExpensePie({ data }: { data: CategorySpending[] }) {
  const money = useMoney();

  const slices = data
    .filter((row) => row.kind === 'expense' && Number(row.spent) > 0)
    .map((row) => ({
      name: row.name,
      value: Number(row.spent),
      color: row.color,
    }));

  const credits = data.filter((row) => row.kind === 'expense' && Number(row.spent) < 0);
  if (slices.length === 0 && credits.length === 0) return null;

  const total = slices.reduce((sum, slice) => sum + slice.value, 0);

  return (
    <div>
      {credits.map((row) => (
        <p key={row.category_id} className="num text-xs text-income">
          {row.name}: {money(Number(row.spent))} · crédito líquido
        </p>
      ))}
      {slices.length > 0 && (
        <p className="text-2xs text-textMuted">
          Percentuais sobre categorias com gasto líquido positivo.
        </p>
      )}
      <div className="flex flex-col items-center gap-4 sm:flex-row sm:gap-6">
        {slices.length > 0 && (
          <div className="h-[180px] w-[180px] shrink-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={slices}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={78}
                  paddingAngle={2}
                  stroke="none"
                >
                  {slices.map((slice) => (
                    <Cell key={slice.name} fill={slice.color} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={{
                    background: tokenColor('surface'),
                    border: `1px solid ${tokenColor('border')}`,
                    borderRadius: 12,
                    fontSize: 12,
                  }}
                  itemStyle={{ color: tokenColor('textPrimary') }}
                  formatter={(value: number, name) => [money(value), name]}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        )}
        {/* Legenda com percentual: o donut mostra proporção, o número confirma. */}
        <div className="w-full min-w-0 flex-1">
          {slices.slice(0, 6).map((slice) => (
            <div key={slice.name} className="flex items-center justify-between py-1">
              <span className="flex items-center gap-2 truncate text-xs text-textSecondary">
                <span
                  className="h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ backgroundColor: slice.color }}
                />
                {slice.name}
              </span>
              <span className="num shrink-0 pl-2 text-xs text-textPrimary">
                {money(slice.value)}
                <span className="pl-2 text-textMuted">
                  {((slice.value / total) * 100).toFixed(0)}%
                </span>
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
