'use client'

/**
 * StatsCards
 * Displays summary statistics cards: total students, present today,
 * absent today, and overall attendance percentage.
 */

import { Users, UserCheck, UserX, TrendingUp } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'

interface StatsCardsProps {
  totalStudents: number
  presentToday: number
  absentToday: number
  overallPercentage: number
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
      color: 'text-primary',
      bg: 'bg-primary/10',
    },
    {
      label: 'Present Today',
      value: presentToday,
      icon: UserCheck,
      color: 'text-success',
      bg: 'bg-success/10',
    },
    {
      label: 'Absent Today',
      value: absentToday,
      icon: UserX,
      color: 'text-destructive',
      bg: 'bg-destructive/10',
    },
    {
      label: 'Overall Attendance',
      value: `${overallPercentage}%`,
      icon: TrendingUp,
      color: 'text-primary',
      bg: 'bg-primary/10',
      progress: overallPercentage,
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
      {stats.map((stat) => (
        <Card key={stat.label} className="gap-0 py-4">
          <CardContent className="flex flex-col gap-3 px-4 md:px-6">
            <div className="flex items-center justify-between">
              <span className="text-xs font-medium text-muted-foreground md:text-sm">
                {stat.label}
              </span>
              <div className={`flex h-8 w-8 items-center justify-center rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </div>
            <div className="text-2xl font-bold tracking-tight text-foreground md:text-3xl">
              {stat.value}
            </div>
            {stat.progress !== undefined && (
              <Progress value={stat.progress} className="h-1.5" />
            )}
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
