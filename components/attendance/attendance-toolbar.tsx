'use client'

/**
 * AttendanceToolbar
 * Controls for date selection, search, filter by status,
 * and "Mark All Present" action with toast feedback.
 */

import { CalendarDays, CheckCheck, Search, Filter } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { toast } from 'sonner'

interface AttendanceToolbarProps {
  selectedDate: string
  onDateChange: (date: string) => void
  searchQuery: string
  onSearchChange: (query: string) => void
  statusFilter: 'all' | 'present' | 'absent'
  onStatusFilterChange: (filter: 'all' | 'present' | 'absent') => void
  onMarkAllPresent: () => void
  hasStudents: boolean
}

export function AttendanceToolbar({
  selectedDate,
  onDateChange,
  searchQuery,
  onSearchChange,
  statusFilter,
  onStatusFilterChange,
  onMarkAllPresent,
  hasStudents,
}: AttendanceToolbarProps) {
  function handleMarkAll() {
    onMarkAllPresent()
    toast.success('All students marked present')
  }

  return (
    <Card className="gap-0 py-0">
      <CardContent className="px-4 py-3 md:px-6">
        <div className="flex flex-col gap-3">
          {/* Top row: Date picker + Mark All Present */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4 text-muted-foreground" />
              <Input
                type="date"
                value={selectedDate}
                onChange={(e) => onDateChange(e.target.value)}
                className="w-auto"
                aria-label="Select attendance date"
              />
            </div>
            <Button
              variant="default"
              size="sm"
              onClick={handleMarkAll}
              disabled={!hasStudents}
            >
              <CheckCheck className="h-4 w-4" />
              Mark All Present
            </Button>
          </div>

          {/* Bottom row: Search + Filter */}
          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-2.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search by name or roll number..."
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                className="pl-9"
                aria-label="Search students"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 shrink-0 text-muted-foreground" />
              <Select
                value={statusFilter}
                onValueChange={(val) => onStatusFilterChange(val as 'all' | 'present' | 'absent')}
              >
                <SelectTrigger className="w-[140px]" aria-label="Filter by attendance status">
                  <SelectValue placeholder="All Students" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Students</SelectItem>
                  <SelectItem value="present">Present Only</SelectItem>
                  <SelectItem value="absent">Absent Only</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
