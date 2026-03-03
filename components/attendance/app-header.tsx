'use client'

/**
 * AppHeader
 * Top header bar with the application title, today's date, and export button.
 */

import { CalendarDays, Download, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate, getTodayDate, exportAsCSV } from '@/lib/attendance-store'

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight text-foreground md:text-xl">
              Attendance Tracker System
            </h1>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Manage and track student attendance
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-1.5 rounded-md bg-secondary px-3 py-1.5 text-sm text-secondary-foreground sm:flex">
            <CalendarDays className="h-3.5 w-3.5" />
            <span className="font-medium">{formatDate(getTodayDate())}</span>
          </div>
          <Button variant="outline" size="sm" onClick={exportAsCSV}>
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export CSV</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
