'use client'

/**
 * AttendanceTable
 * Displays the student list with attendance marking buttons.
 * Supports alternating row colors, and shows Present/Absent badges.
 * Includes delete confirmation dialog.
 */

import { type Student } from '@/lib/attendance-store'
import { Trash2, UserCheck, UserX, UserMinus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog'

interface AttendanceTableProps {
  students: Student[]
  getStatus: (studentId: string) => 'present' | 'absent' | null
  onMark: (studentId: string, status: 'present' | 'absent') => void
  onDelete: (studentId: string) => void
  formattedDate: string
}

export function AttendanceTable({
  students,
  getStatus,
  onMark,
  onDelete,
  formattedDate,
}: AttendanceTableProps) {
  if (students.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <UserMinus className="h-6 w-6 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">No students found</p>
          <p className="mt-1 text-xs text-muted-foreground">
            Add a student above or adjust your search filters.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="py-4">
        <CardTitle className="text-base">
          Student Attendance
        </CardTitle>
        <CardDescription>
          {formattedDate} &middot; {students.length} student{students.length !== 1 ? 's' : ''}
        </CardDescription>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50 hover:bg-muted/50">
              <TableHead className="w-[80px] pl-4 md:pl-6">Roll No.</TableHead>
              <TableHead>Name</TableHead>
              <TableHead className="w-[100px] text-center">Status</TableHead>
              <TableHead className="w-[220px] text-center">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student, idx) => {
              const status = getStatus(student.id)
              return (
                <TableRow
                  key={student.id}
                  className={idx % 2 === 0 ? 'bg-card' : 'bg-muted/30'}
                >
                  <TableCell className="pl-4 font-mono text-xs text-muted-foreground md:pl-6">
                    {student.rollNumber}
                  </TableCell>
                  <TableCell className="font-medium text-foreground">
                    {student.name}
                  </TableCell>
                  <TableCell className="text-center">
                    {status === 'present' && (
                      <Badge className="bg-success text-success-foreground">Present</Badge>
                    )}
                    {status === 'absent' && (
                      <Badge variant="destructive">Absent</Badge>
                    )}
                    {status === null && (
                      <Badge variant="outline" className="text-muted-foreground">
                        Unmarked
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-1.5">
                      <Button
                        variant={status === 'present' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onMark(student.id, 'present')}
                        className={
                          status === 'present'
                            ? 'bg-success text-success-foreground hover:bg-success/90'
                            : ''
                        }
                        aria-label={`Mark ${student.name} as present`}
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Present</span>
                      </Button>
                      <Button
                        variant={status === 'absent' ? 'destructive' : 'outline'}
                        size="sm"
                        onClick={() => onMark(student.id, 'absent')}
                        aria-label={`Mark ${student.name} as absent`}
                      >
                        <UserX className="h-3.5 w-3.5" />
                        <span className="hidden sm:inline">Absent</span>
                      </Button>

                      {/* Delete with confirmation */}
                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon-sm"
                            className="text-muted-foreground hover:text-destructive"
                            aria-label={`Delete student ${student.name}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </Button>
                        </AlertDialogTrigger>
                        <AlertDialogContent>
                          <AlertDialogHeader>
                            <AlertDialogTitle>Delete Student</AlertDialogTitle>
                            <AlertDialogDescription>
                              Are you sure you want to delete{' '}
                              <strong>{student.name}</strong> (Roll: {student.rollNumber})?
                              This will permanently remove the student and all their attendance records.
                            </AlertDialogDescription>
                          </AlertDialogHeader>
                          <AlertDialogFooter>
                            <AlertDialogCancel>Cancel</AlertDialogCancel>
                            <AlertDialogAction
                              onClick={() => onDelete(student.id)}
                              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                            >
                              Delete
                            </AlertDialogAction>
                          </AlertDialogFooter>
                        </AlertDialogContent>
                      </AlertDialog>
                    </div>
                  </TableCell>
                </TableRow>
              )
            })}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  )
}
