import { CheckCircle2Icon, Search, X } from "lucide-react";
import { Button } from "../../../components/ui/button";
import { TableCell, TableRow } from "../../../components/ui/table";
import { Dialog, DialogTrigger } from "../../../components/ui/dialog";
import { OrderDetails } from "../../../components/order-details";

// export interface OrderTableRowProps {}

export function OrderTableRow() {
  return (
<TableRow>
      <TableCell>
        <Dialog>
          <DialogTrigger asChild>
            <Button variant="outline" size="xs">
              <Search className="h-3 w-3" />
              <span className="sr-only">Detalhes do pedido</span>
            </Button>
          </DialogTrigger>

          <OrderDetails />
        </Dialog>
      </TableCell>

      <TableCell className="font-mono text-xs font-medium">
        gdp423094pgdas12g
      </TableCell>

      <TableCell className="text-muted-foreground">há 15 min</TableCell>

      <TableCell>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-slate-400" />
          <span className="font-medium text-muted-foreground">Pendente</span>
        </div>
      </TableCell>

      <TableCell className="font-medium">Nome do Cliente da Silva</TableCell>

      <TableCell className="font-medium">R$ 179,98</TableCell>

      <TableCell className="font-medium">
        <Button variant="ghost" size="xs">
          <CheckCircle2Icon className="mr-2 h-3 w-3" />
          Aprovar
        </Button>
      </TableCell>

      <TableCell className="font-medium">
        <Button variant="ghost" size="xs">
          <X className="mr-2 h-3 w-3" />
          Cancelar
        </Button>
      </TableCell>
    </TableRow>
  )
}