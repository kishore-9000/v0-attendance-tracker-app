'use client'

/**
 * AttendanceChart
 * Displays a bar chart showing daily attendance trends across all recorded dates.
 */

import { useMemo } from 'react'
import { type AttendanceRecord, type Student } from '@/lib/attendance-store'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { TrendingUp, BarChart3 } from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

interface AttendanceChartProps {
  students: Student[]
  records: AttendanceRecord[]
  dates: string[]
}

function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

export function AttendanceChart({ students, records, dates }: AttendanceChartProps) {
  const chartData = useMemo(() => {
    const sortedDates = [...dates].sort().slice(-14) // Last 14 days
    return sortedDates.map((date) => {
      const dayRecords = records.filter((r) => r.date === date)
      const present = dayRecords.filter((r) => r.status === 'present').length
      const absent = dayRecords.filter((r) => r.status === 'absent').length
      return {
        date: formatShortDate(date),
        Present: present,
        Absent: absent,
      }
    })
  }, [records, dates])

  if (chartData.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <BarChart3 className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">No chart data yet</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Mark attendance on different dates to see trends here.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="gap-0 py-0 overflow-hidden">
      <CardHeader className="py-4">
        <CardTitle className="flex items-center gap-2 text-base">
          <TrendingUp className="h-4 w-4 text-primary" />
          Attendance Trend
        </CardTitle>
        <CardDescription>
          Daily attendance overview (last {chartData.length} day{chartData.length !== 1 ? 's' : ''})
        </CardDescription>
      </CardHeader>
      <CardContent className="px-2 pb-4 md:px-6">
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} barGap={2}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                allowDecimals={false}
                tick={{ fontSize: 12, fill: 'var(--muted-foreground)' }}
                tickLine={false}
                axisLine={false}
                width={30}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'var(--card)',
                  borderColor: 'var(--border)',
                  borderRadius: '0.5rem',
                  color: 'var(--foreground)',
                  fontSize: '0.875rem',
                }}
                cursor={{ fill: 'var(--accent)', opacity: 0.5 }}
              />
              <Legend
                iconType="circle"
                iconSize={8}
                wrapperStyle={{ fontSize: '0.8rem' }}
              />
              <Bar
                dataKey="Present"
                fill="var(--success)"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
              <Bar
                dataKey="Absent"
                fill="var(--destructive)"
                radius={[4, 4, 0, 0]}
                maxBarSize={40}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
