'use client'

/**
 * AttendanceDashboard
 * Main client-side component that orchestrates the entire attendance tracker.
 * Manages state via the useAttendance hook, handles filtering/searching,
 * and renders all sub-components within a tabbed layout.
 */

import { useState, useMemo } from 'react'
import { useAttendance } from '@/hooks/use-attendance'
import { formatDate, getAttendanceForDate } from '@/lib/attendance-store'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { ClipboardList, BarChart3, TrendingUp } from 'lucide-react'
import { AppHeader } from '@/components/attendance/app-header'
import { StatsCards } from '@/components/attendance/stats-cards'
import { AddStudentForm } from '@/components/attendance/add-student-form'
import { AttendanceToolbar } from '@/components/attendance/attendance-toolbar'
import { AttendanceTable } from '@/components/attendance/attendance-table'
import { SummaryTable } from '@/components/attendance/summary-table'
import { AttendanceChart } from '@/components/attendance/attendance-chart'

export function AttendanceDashboard() {
  const {
    students,
    records,
    selectedDate,
    setSelectedDate,
    addStudent,
    removeStudent,
    markAttendance,
    markAllPresent,
    getStatus,
    summaries,
    overall,
    dates,
  } = useAttendance()

  /* ── Local UI state ───────────────────────────────── */
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'present' | 'absent'>('all')

  /* ── Derived / computed values ───────────────────── */

  // Filter students by search + status
  // Note: `records` is included as a dependency so the list re-renders
  // after marking attendance even though getAttendanceForDate reads localStorage.
  const filteredStudents = useMemo(() => {
    let result = students

    // Search by name or roll number
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (s) =>
          s.name.toLowerCase().includes(query) ||
          s.rollNumber.toLowerCase().includes(query)
      )
    }

    // Filter by attendance status
    if (statusFilter !== 'all') {
      result = result.filter((s) => {
        const status = getAttendanceForDate(s.id, selectedDate)
        if (statusFilter === 'present') return status === 'present'
        if (statusFilter === 'absent') return status === 'absent'
        return true
      })
    }

    return result
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [students, records, searchQuery, statusFilter, selectedDate])

  // Count present/absent for selected date
  const presentToday = useMemo(() => {
    return students.filter(
      (s) => getAttendanceForDate(s.id, selectedDate) === 'present'
    ).length
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [students, records, selectedDate])

  const absentToday = useMemo(() => {
    return students.filter(
      (s) => getAttendanceForDate(s.id, selectedDate) === 'absent'
    ).length
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [students, records, selectedDate])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 px-4 py-5 md:gap-5 md:px-6">
        {/* Stats overview */}
        <StatsCards
          totalStudents={students.length}
          presentToday={presentToday}
          absentToday={absentToday}
          overallPercentage={overall.percentage}
        />

        {/* Add student form */}
        <AddStudentForm onAdd={addStudent} />

        {/* Tabs: Attendance / Summary / Chart */}
        <Tabs defaultValue="attendance" className="flex flex-col gap-4">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="attendance" className="flex-1 sm:flex-none gap-1.5">
              <ClipboardList className="h-3.5 w-3.5" />
              <span>Attendance</span>
            </TabsTrigger>
            <TabsTrigger value="summary" className="flex-1 sm:flex-none gap-1.5">
              <BarChart3 className="h-3.5 w-3.5" />
              <span>Summary</span>
            </TabsTrigger>
            <TabsTrigger value="trends" className="flex-1 sm:flex-none gap-1.5">
              <TrendingUp className="h-3.5 w-3.5" />
              <span>Trends</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="attendance" className="flex flex-col gap-4">
            {/* Toolbar: date, search, filter, mark all */}
            <AttendanceToolbar
              selectedDate={selectedDate}
              onDateChange={setSelectedDate}
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              statusFilter={statusFilter}
              onStatusFilterChange={setStatusFilter}
              onMarkAllPresent={markAllPresent}
              hasStudents={students.length > 0}
            />

            {/* Main attendance table */}
            <AttendanceTable
              students={filteredStudents}
              getStatus={getStatus}
              onMark={markAttendance}
              onDelete={removeStudent}
              formattedDate={formatDate(selectedDate)}
            />
          </TabsContent>

          <TabsContent value="summary">
            <SummaryTable
              summaries={summaries}
              overallPercentage={overall.percentage}
            />
          </TabsContent>

          <TabsContent value="trends">
            <AttendanceChart
              students={students}
              records={records}
              dates={dates}
            />
          </TabsContent>
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-3 text-center text-[11px] text-muted-foreground">
        <p>Attendance Tracker &middot; Data stored locally in your browser</p>
      </footer>
    </div>
  )
}
