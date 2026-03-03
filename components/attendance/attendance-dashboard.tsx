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
import { ClipboardList, BarChart3 } from 'lucide-react'
import { AppHeader } from '@/components/attendance/app-header'
import { StatsCards } from '@/components/attendance/stats-cards'
import { AddStudentForm } from '@/components/attendance/add-student-form'
import { AttendanceToolbar } from '@/components/attendance/attendance-toolbar'
import { AttendanceTable } from '@/components/attendance/attendance-table'
import { SummaryTable } from '@/components/attendance/summary-table'

export function AttendanceDashboard() {
  const {
    students,
    selectedDate,
    setSelectedDate,
    addStudent,
    removeStudent,
    markAttendance,
    markAllPresent,
    getStatus,
    summaries,
    overall,
  } = useAttendance()

  /* ── Local UI state ───────────────────────────────── */
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'present' | 'absent'>('all')

  /* ── Derived / computed values ───────────────────── */

  // Filter students by search + status
  const filteredStudents = useMemo(() => {
    let result = students

    // Search by name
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
  }, [students, searchQuery, statusFilter, selectedDate])

  // Count present/absent for today
  const presentToday = useMemo(() => {
    return students.filter(
      (s) => getAttendanceForDate(s.id, selectedDate) === 'present'
    ).length
  }, [students, selectedDate])

  const absentToday = useMemo(() => {
    return students.filter(
      (s) => getAttendanceForDate(s.id, selectedDate) === 'absent'
    ).length
  }, [students, selectedDate])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <AppHeader />

      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 px-4 py-6 md:px-6">
        {/* Stats overview */}
        <StatsCards
          totalStudents={students.length}
          presentToday={presentToday}
          absentToday={absentToday}
          overallPercentage={overall.percentage}
        />

        {/* Add student form */}
        <AddStudentForm onAdd={addStudent} />

        {/* Tabs: Attendance vs Summary */}
        <Tabs defaultValue="attendance" className="flex flex-col gap-4">
          <TabsList className="w-full sm:w-auto">
            <TabsTrigger value="attendance" className="flex-1 sm:flex-none">
              <ClipboardList className="h-4 w-4" />
              Attendance
            </TabsTrigger>
            <TabsTrigger value="summary" className="flex-1 sm:flex-none">
              <BarChart3 className="h-4 w-4" />
              Summary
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
        </Tabs>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-4 text-center text-xs text-muted-foreground">
        <p>Attendance Tracker System &middot; Data stored locally in your browser</p>
      </footer>
    </div>
  )
}
