import { DollarSign } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card";

export function DayOrdersAmountCard() {
  const dia = '01/05';
  
  return (
    <Card>
      <CardHeader className="flex-row items-center justify-between space-y-6 pb-2">
        <CardTitle className="text-base font-semibold">Pedidos {dia}</CardTitle>
        <DollarSign className="h-4 w-4 text-muted-foreground"></DollarSign>
      </CardHeader>
      <CardContent className="space-y-1">
        <span className="text-2xl font-bold tracking-tight">
          12
        </span>
        <p className="text-xs text-muted-foreground">
          <span className="text-rose-500 dark:text-rose-400">
            -4%
          </span>
          em relação a ontem
        </p>
      </CardContent>
    </Card>
  )
}