import { DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";

export function MonthRevenueCard() {
  const mes = 'Maio';

  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-6 pb-2">
        <CardTitle className="text-base font-semibold">Receita total {mes}</CardTitle>
        <DollarSign className="h-4 w-4 text-muted-foreground"></DollarSign>
      </CardHeader>
      <CardContent className="space-y-1">
        <span className="text-2xl font-bold tracking-tight">
          R$ { 179 * 12 }
        </span>
        <p className="text-xs text-muted-foreground">
          <span className="text-emerald-500 dark:text-emerald-400">
            +2%
          </span>
          em relação ao mês passado
        </p>
      </CardContent>
    </Card>
  )
}