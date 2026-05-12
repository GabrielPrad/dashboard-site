import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../../components/ui/card";
import { ResponsiveContainer, LineChart, XAxis, YAxis, CartesianGrid, Line, Tooltip } from 'recharts'
import colors from "tailwindcss/colors"

const data = [
  {
    date: '01/05', revenue: 6000
  },
  {
    date: '02/05', revenue: 950
  },
  {
    date: '03/05', revenue: 3299
  },
  {
    date: '04/05', revenue: 3205
  },
  {
    date: '05/05', revenue: 5505
  },
  {
    date: '06/05', revenue: 6000
  },
  {
    date: '07/05', revenue: 7000
  },
  {
    date: '08/05', revenue: 2700
  },
  {
    date: '09/05', revenue: 1500
  },
  {
    date: '10/05', revenue: 10000
  }
]

export function RevenueChart() {
  return (
    <Card className="col-span-6">
      <CardHeader className="flex-row items-center justify-between pb-8">
        <div className="space-y-1">
          <CardTitle className="text-base font-medium">
            Receita no período
          </CardTitle>
          <CardDescription>Receita diária no período</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={data} style={{ fontSize: 12 }}>
            <XAxis tickLine={false} axisLine={false} dy={16} />
            <YAxis stroke="#888" axisLine={false} tickLine={false} width={80} tickFormatter={(value:number) => value.toLocaleString('pt-BR', {
              style: 'currency',
              currency: 'BRL'  
            })} 
            />

            <CartesianGrid vertical={false} className="stroke-muted" />
            <Line type="linear" strokeWidth={2} dataKey="revenue" stroke={colors.sky[600]} />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}