'use client'

/**
 * StatsCards
 * Displays summary statistics cards with animated counters.
 */

import { Users, UserCheck, UserX, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import { useAnimatedNumber } from '@/hooks/use-animated-number'

interface StatsCardsProps {
  totalStudents: number
  presentToday: number
  absentToday: number
  overallPercentage: number
}

function AnimatedStat({ value, suffix = '' }: { value: number; suffix?: string }) {
  const display = useAnimatedNumber(value)
  return <>{display}{suffix}</>
}

export function StatsCards({
  totalStudents,
  presentToday,
  absentToday,
  overallPercentage,
}: StatsCardsProps) {
  const stats = [
    {
      label: 'Total Students',
      value: totalStudents,
      icon: Users,
      iconClassName: 'text-primary',
      bgClassName: 'bg-primary/10',
    },
    {
      label: 'Present Today',
      value: presentToday,
      icon: UserCheck,
      iconClassName: 'text-success',
      bgClassName: 'bg-success/10',
    },
    {
      label: 'Absent Today',
      value: absentToday,
      icon: UserX,
      iconClassName: 'text-destructive',
      bgClassName: 'bg-destructive/10',
    },
    {
      label: 'Attendance Rate',
      value: overallPercentage,
      icon: TrendingUp,
      iconClassName: 'text-primary',
      bgClassName: 'bg-primary/10',
      suffix: '%',
      progress: overallPercentage,
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="gap-0 py-3 transition-shadow hover:shadow-md">
          <CardContent className="flex flex-col gap-2 px-4">
            <div className="flex items-center justify-between">
              <span className="text-[11px] font-medium text-muted-foreground uppercase tracking-wider">
                {stat.label}
              </span>
              <div className={`flex h-7 w-7 items-center justify-center rounded-md ${stat.bgClassName}`}>
                <stat.icon className={`h-3.5 w-3.5 ${stat.iconClassName}`} />
              </div>
            </div>
            <div className="text-2xl font-bold tabular-nums tracking-tight text-foreground">
              <AnimatedStat value={stat.value} suffix={stat.suffix} />
            </div>
            {stat.progress !== undefined && (
              <Progress value={stat.progress} className="h-1" />
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
