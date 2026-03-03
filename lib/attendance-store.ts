/**
 * Attendance Store
 * Manages all data persistence using localStorage.
 * Handles students, attendance records, and provides utility functions
 * for computing summaries and statistics.
 */

/* ── Types ─────────────────────────────────────────────────────── */

export interface Student {
  id: string
  name: string
  rollNumber: string
  createdAt: string
}

export interface AttendanceRecord {
  studentId: string
  date: string // YYYY-MM-DD
  status: 'present' | 'absent'
}

export interface StudentSummary {
  student: Student
  totalDays: number
  presentDays: number
  absentDays: number
  percentage: number
}

/* ── Storage Keys ──────────────────────────────────────────────── */

const STUDENTS_KEY = 'attendance_tracker_students'
const ATTENDANCE_KEY = 'attendance_tracker_records'

/* ── Helpers ───────────────────────────────────────────────────── */

/** Returns today's date as YYYY-MM-DD */
export function getTodayDate(): string {
  return new Date().toISOString().split('T')[0]
}

/** Formats a YYYY-MM-DD string into a human-readable date */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

/** Generates a unique ID */
function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9)
}

/* ── Student CRUD ──────────────────────────────────────────────── */

/** Retrieve all students from localStorage */
export function getStudents(): Student[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(STUDENTS_KEY)
  return data ? JSON.parse(data) : []
}

/** Save students array to localStorage */
function saveStudents(students: Student[]): void {
  localStorage.setItem(STUDENTS_KEY, JSON.stringify(students))
}

/** Add a new student; returns error string if duplicate roll number */
export function addStudent(name: string, rollNumber: string): { success: boolean; error?: string; student?: Student } {
  const students = getStudents()
  const trimmedRoll = rollNumber.trim()
  const trimmedName = name.trim()

  if (!trimmedName) return { success: false, error: 'Name is required.' }
  if (!trimmedRoll) return { success: false, error: 'Roll number is required.' }

  // Check for duplicate roll numbers (case-insensitive)
  const duplicate = students.find(
    (s) => s.rollNumber.toLowerCase() === trimmedRoll.toLowerCase()
  )
  if (duplicate) {
    return { success: false, error: `Roll number "${trimmedRoll}" already exists.` }
  }

  const student: Student = {
    id: generateId(),
    name: trimmedName,
    rollNumber: trimmedRoll,
    createdAt: new Date().toISOString(),
  }
  students.push(student)
  saveStudents(students)

  return { success: true, student }
}

/** Delete a student and all their attendance records */
export function deleteStudent(studentId: string): void {
  const students = getStudents().filter((s) => s.id !== studentId)
  saveStudents(students)

  // Also remove attendance records for this student
  const records = getAttendanceRecords().filter((r) => r.studentId !== studentId)
  saveAttendanceRecords(records)
}

/* ── Attendance CRUD ───────────────────────────────────────────── */

/** Retrieve all attendance records */
export function getAttendanceRecords(): AttendanceRecord[] {
  if (typeof window === 'undefined') return []
  const data = localStorage.getItem(ATTENDANCE_KEY)
  return data ? JSON.parse(data) : []
}

/** Save attendance records to localStorage */
function saveAttendanceRecords(records: AttendanceRecord[]): void {
  localStorage.setItem(ATTENDANCE_KEY, JSON.stringify(records))
}

/** Mark attendance for a single student on a given date */
export function markAttendance(studentId: string, date: string, status: 'present' | 'absent'): void {
  const records = getAttendanceRecords()

  // Check if a record already exists for this student+date
  const existingIdx = records.findIndex(
    (r) => r.studentId === studentId && r.date === date
  )

  if (existingIdx >= 0) {
    records[existingIdx].status = status
  } else {
    records.push({ studentId, date, status })
  }

  saveAttendanceRecords(records)
}

/** Mark all students as present for a given date */
export function markAllPresent(date: string): void {
  const students = getStudents()
  const records = getAttendanceRecords()

  students.forEach((student) => {
    const existingIdx = records.findIndex(
      (r) => r.studentId === student.id && r.date === date
    )
    if (existingIdx >= 0) {
      records[existingIdx].status = 'present'
    } else {
      records.push({ studentId: student.id, date, status: 'present' })
    }
  })

  saveAttendanceRecords(records)
}

/** Get attendance status for a student on a specific date */
export function getAttendanceForDate(studentId: string, date: string): 'present' | 'absent' | null {
  const records = getAttendanceRecords()
  const record = records.find((r) => r.studentId === studentId && r.date === date)
  return record ? record.status : null
}

/* ── Summary / Statistics ──────────────────────────────────────── */

/** Get per-student attendance summary across all dates */
export function getStudentSummaries(): StudentSummary[] {
  const students = getStudents()
  const records = getAttendanceRecords()

  return students.map((student) => {
    const studentRecords = records.filter((r) => r.studentId === student.id)
    const totalDays = studentRecords.length
    const presentDays = studentRecords.filter((r) => r.status === 'present').length
    const absentDays = totalDays - presentDays
    const percentage = totalDays > 0 ? Math.round((presentDays / totalDays) * 100) : 0

    return { student, totalDays, presentDays, absentDays, percentage }
  })
}

/** Get overall class attendance percentage */
export function getOverallAttendance(): { percentage: number; totalRecords: number; presentRecords: number } {
  const records = getAttendanceRecords()
  const totalRecords = records.length
  const presentRecords = records.filter((r) => r.status === 'present').length
  const percentage = totalRecords > 0 ? Math.round((presentRecords / totalRecords) * 100) : 0

  return { percentage, totalRecords, presentRecords }
}

/** Get all unique dates that have attendance records, sorted descending */
export function getAttendanceDates(): string[] {
  const records = getAttendanceRecords()
  const dates = [...new Set(records.map((r) => r.date))]
  return dates.sort((a, b) => b.localeCompare(a))
}

/* ── CSV Export ─────────────────────────────────────────────────── */

/** Export all attendance data as a CSV string and trigger download */
export function exportAsCSV(): boolean {
  const students = getStudents()
  const records = getAttendanceRecords()
  const dates = getAttendanceDates().sort()

  if (students.length === 0 || dates.length === 0) {
    return false
  }

  // Header row
  const headers = ['Roll Number', 'Name', ...dates, 'Present', 'Absent', 'Percentage']
  const rows: string[][] = []

  students.forEach((student) => {
    const row: string[] = [student.rollNumber, student.name]
    let present = 0
    let absent = 0

    dates.forEach((date) => {
      const record = records.find(
        (r) => r.studentId === student.id && r.date === date
      )
      if (record) {
        row.push(record.status === 'present' ? 'P' : 'A')
        if (record.status === 'present') present++
        else absent++
      } else {
        row.push('-')
      }
    })

    const total = present + absent
    const pct = total > 0 ? Math.round((present / total) * 100) : 0
    row.push(present.toString(), absent.toString(), pct + '%')
    rows.push(row)
  })

  const csvContent =
    [headers.join(','), ...rows.map((r) => r.map((c) => `"${c}"`).join(','))].join('\n')

  // Trigger browser download
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = `attendance_${getTodayDate()}.csv`
  link.click()
  URL.revokeObjectURL(url)

  return true
}
