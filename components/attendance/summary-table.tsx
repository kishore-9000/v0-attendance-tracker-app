'use client'

/**
 * SummaryTable
 * Displays per-student attendance summary with progress bars,
 * showing total days, present/absent counts, and percentage.
 */

import { type StudentSummary } from '@/lib/attendance-store'
import { BarChart3, UserMinus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Progress } from '@/components/ui/progress'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { Badge } from '@/components/ui/badge'

interface SummaryTableProps {
  summaries: StudentSummary[]
  overallPercentage: number
}

function getPercentageBadge(pct: number) {
  if (pct >= 75) return <Badge className="bg-success text-success-foreground text-[11px] tabular-nums">{pct}%</Badge>
  if (pct >= 50) return <Badge className="bg-warning text-warning-foreground text-[11px] tabular-nums">{pct}%</Badge>
  return <Badge variant="destructive" className="text-[11px] tabular-nums">{pct}%</Badge>
}

export function SummaryTable({ summaries, overallPercentage }: SummaryTableProps) {
  if (summaries.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <UserMinus className="h-5 w-5 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">No data yet</p>
          <p className="mt-1 max-w-[260px] text-xs text-muted-foreground leading-relaxed">
            Add students and mark attendance to see summaries here.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-primary" />
            <div>
              <CardTitle className="text-sm">Attendance Summary</CardTitle>
              <CardDescription className="text-xs">
                Overall class attendance: {overallPercentage}%
              </CardDescription>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-xl font-bold tabular-nums text-foreground">{overallPercentage}%</span>
            <Progress value={overallPercentage} className="h-1 w-20" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="pl-4 md:pl-6 text-xs">Roll No.</TableHead>
              <TableHead className="text-xs">Name</TableHead>
              <TableHead className="text-center text-xs">Days</TableHead>
              <TableHead className="text-center text-xs">Present</TableHead>
              <TableHead className="text-center text-xs">Absent</TableHead>
              <TableHead className="w-[180px] text-xs">Attendance</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {summaries.map((summary, idx) => (
              <TableRow
                key={summary.student.id}
                className={`transition-colors ${idx % 2 === 0 ? 'bg-card' : 'bg-muted/20'}`}
              >
                <TableCell className="pl-4 font-mono text-xs text-muted-foreground md:pl-6">
                  {summary.student.rollNumber}
                </TableCell>
                <TableCell className="text-sm font-medium text-foreground">
                  {summary.student.name}
                </TableCell>
                <TableCell className="text-center text-xs tabular-nums text-muted-foreground">
                  {summary.totalDays}
                </TableCell>
                <TableCell className="text-center text-xs tabular-nums font-medium text-success">
                  {summary.presentDays}
                </TableCell>
                <TableCell className="text-center text-xs tabular-nums font-medium text-destructive">
                  {summary.absentDays}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress
                      value={summary.percentage}
                      className="h-1.5 flex-1"
                    />
                    {getPercentageBadge(summary.percentage)}
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
