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

interface SummaryTableProps {
  summaries: StudentSummary[]
  overallPercentage: number
}

function getPercentageColor(pct: number): string {
  if (pct >= 75) return 'text-success'
  if (pct >= 50) return 'text-warning-foreground'
  return 'text-destructive'
}

export function SummaryTable({ summaries, overallPercentage }: SummaryTableProps) {
  if (summaries.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <UserMinus className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">No data yet</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Add students and mark attendance to see summaries.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="py-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2 text-base">
              <BarChart3 className="h-4 w-4 text-primary" />
              Attendance Summary
            </CardTitle>
            <CardDescription>
              Overall class attendance: {overallPercentage}%
            </CardDescription>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-2xl font-bold text-foreground">{overallPercentage}%</span>
            <Progress value={overallPercentage} className="h-1.5 w-24" />
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="pl-4 md:pl-6">Roll No.</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="text-center">Total Days</TableHead>
              <TableHead className="text-center">Present</TableHead>
              <TableHead className="text-center">Absent</TableHead>
              <TableHead className="w-[200px]">Attendance %</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {summaries.map((summary, idx) => (
              <TableRow
                key={summary.student.id}
                className={idx % 2 === 0 ? 'bg-card' : 'bg-muted/30'}
              >
                <TableCell className="pl-4 font-mono text-xs text-muted-foreground md:pl-6">
                  {summary.student.rollNumber}
                </TableCell>
                <TableCell className="font-medium text-foreground">
                  {summary.student.name}
                </TableCell>
                <TableCell className="text-center text-muted-foreground">
                  {summary.totalDays}
                </TableCell>
                <TableCell className="text-center font-medium text-success">
                  {summary.presentDays}
                </TableCell>
                <TableCell className="text-center font-medium text-destructive">
                  {summary.absentDays}
                </TableCell>
                <TableCell>
                  <div className="flex items-center gap-2">
                    <Progress
                      value={summary.percentage}
                      className="h-2 flex-1"
                    />
                    <span className={`min-w-[40px] text-right text-sm font-semibold ${getPercentageColor(summary.percentage)}`}>
                      {summary.percentage}%
                    </span>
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
