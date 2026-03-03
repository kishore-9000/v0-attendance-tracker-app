'use client'

/**
 * useAttendance hook
 * Provides reactive state management for the attendance tracker.
 * Wraps the localStorage-based store with React state so the UI
 * re-renders when data changes.
 */

import { useState, useCallback, useEffect } from 'react'
import {
  type Student,
  type AttendanceRecord,
  type StudentSummary,
  getStudents,
  getAttendanceRecords,
  addStudent as storeAddStudent,
  deleteStudent as storeDeleteStudent,
  markAttendance as storeMarkAttendance,
  markAllPresent as storeMarkAllPresent,
  getAttendanceForDate,
  getStudentSummaries,
  getOverallAttendance,
  getAttendanceDates,
  getTodayDate,
} from '@/lib/attendance-store'

export function useAttendance() {
  const [students, setStudents] = useState<Student[]>([])
  const [records, setRecords] = useState<AttendanceRecord[]>([])
  const [selectedDate, setSelectedDate] = useState<string>(getTodayDate())

  // Load data from localStorage on mount
  useEffect(() => {
    setStudents(getStudents())
    setRecords(getAttendanceRecords())
  }, [])

  /** Refresh state from localStorage */
  const refresh = useCallback(() => {
    setStudents(getStudents())
    setRecords(getAttendanceRecords())
  }, [])

  /** Add a student */
  const addStudent = useCallback(
    (name: string, rollNumber: string) => {
      const result = storeAddStudent(name, rollNumber)
      if (result.success) refresh()
      return result
    },
    [refresh]
  )

  /** Delete a student */
  const removeStudent = useCallback(
    (studentId: string) => {
      storeDeleteStudent(studentId)
      refresh()
    },
    [refresh]
  )

  /** Mark attendance for a single student */
  const markAttendance = useCallback(
    (studentId: string, status: 'present' | 'absent') => {
      storeMarkAttendance(studentId, selectedDate, status)
      refresh()
    },
    [selectedDate, refresh]
  )

  /** Mark all students present for the selected date */
  const markAllPresent = useCallback(() => {
    storeMarkAllPresent(selectedDate)
    refresh()
  }, [selectedDate, refresh])

  /** Get attendance status for a student on the selected date */
  const getStatus = useCallback(
    (studentId: string): 'present' | 'absent' | null => {
      return getAttendanceForDate(studentId, selectedDate)
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [selectedDate, records]
  )

  /** Get summaries for all students */
  const summaries: StudentSummary[] = getStudentSummaries()

  /** Get overall class attendance */
  const overall = getOverallAttendance()

  /** Get all unique dates with attendance data */
  const dates = getAttendanceDates()

  return {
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
    refresh,
  }
}
