'use client'

/**
 * AppHeader
 * Top header bar with the application title, today's date, dark mode toggle,
 * and export button.
 */

import { CalendarDays, Download, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { formatDate, getTodayDate, exportAsCSV } from '@/lib/attendance-store'
import { ThemeToggle } from '@/components/attendance/theme-toggle'
import { toast } from 'sonner'

export function AppHeader() {
  function handleExport() {
    const success = exportAsCSV()
    if (success) {
      toast.success('CSV exported successfully')
    } else {
      toast.info('No data to export', {
        description: 'Add students and mark attendance first.',
      })
    }
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-6">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCap className="h-[18px] w-[18px]" />
          </div>
          <div>
            <h1 className="text-base font-semibold tracking-tight text-foreground md:text-lg">
              Attendance Tracker
            </h1>
            <p className="hidden text-xs text-muted-foreground sm:block">
              Manage student attendance
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-1.5 rounded-md bg-secondary px-2.5 py-1.5 text-xs text-secondary-foreground sm:flex">
            <CalendarDays className="h-3 w-3" />
            <span className="font-medium">{formatDate(getTodayDate())}</span>
          </div>
          <ThemeToggle />
          <Button variant="outline" size="sm" onClick={handleExport} className="h-9">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
