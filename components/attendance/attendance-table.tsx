'use client'

/**
 * AttendanceTable
 * Displays the student list with attendance marking buttons.
 * Includes delete confirmation dialog and toast feedback.
 */

import { type Student } from '@/lib/attendance-store'
import { Trash2, UserCheck, UserX, UserMinus, ClipboardList } from 'lucide-react'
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
import { toast } from 'sonner'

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
  function handleDelete(student: Student) {
    onDelete(student.id)
    toast.success(`${student.name} removed`, {
      description: `Roll number: ${student.rollNumber}`,
    })
  }

  if (students.length === 0) {
    return (
      <Card>
        <CardContent className="flex flex-col items-center justify-center py-16 text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-muted">
            <UserMinus className="h-5 w-5 text-muted-foreground" />
          </div>
          <p className="mt-4 text-sm font-medium text-foreground">No students found</p>
          <p className="mt-1 max-w-[260px] text-xs text-muted-foreground leading-relaxed">
            Add a student using the form above, or adjust your search and filter settings.
          </p>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="gap-0 overflow-hidden py-0">
      <CardHeader className="py-3">
        <div className="flex items-center gap-2">
          <ClipboardList className="h-4 w-4 text-primary" />
          <div>
            <CardTitle className="text-sm">
              Student Attendance
            </CardTitle>
            <CardDescription className="text-xs">
              {formattedDate} &middot; {students.length} student{students.length !== 1 ? 's' : ''}
            </CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="p-0">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/40 hover:bg-muted/40">
              <TableHead className="w-[80px] pl-4 md:pl-6 text-xs">Roll No.</TableHead>
              <TableHead className="text-xs">Name</TableHead>
              <TableHead className="w-[100px] text-center text-xs">Status</TableHead>
              <TableHead className="w-[200px] text-center text-xs">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {students.map((student, idx) => {
              const status = getStatus(student.id)
              return (
                <TableRow
                  key={student.id}
                  className={`transition-colors ${idx % 2 === 0 ? 'bg-card' : 'bg-muted/20'}`}
                >
                  <TableCell className="pl-4 font-mono text-xs text-muted-foreground md:pl-6">
                    {student.rollNumber}
                  </TableCell>
                  <TableCell className="text-sm font-medium text-foreground">
                    {student.name}
                  </TableCell>
                  <TableCell className="text-center">
                    {status === 'present' && (
                      <Badge className="bg-success text-success-foreground text-[11px]">Present</Badge>
                    )}
                    {status === 'absent' && (
                      <Badge variant="destructive" className="text-[11px]">Absent</Badge>
                    )}
                    {status === null && (
                      <Badge variant="outline" className="text-muted-foreground text-[11px]">
                        Unmarked
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center justify-center gap-1">
                      <Button
                        variant={status === 'present' ? 'default' : 'outline'}
                        size="sm"
                        onClick={() => onMark(student.id, 'present')}
                        className={
                          status === 'present'
                            ? 'bg-success text-success-foreground hover:bg-success/90 h-7 text-xs'
                            : 'h-7 text-xs'
                        }
                        aria-label={`Mark ${student.name} as present`}
                      >
                        <UserCheck className="h-3 w-3" />
                        <span className="hidden sm:inline">Present</span>
                      </Button>
                      <Button
                        variant={status === 'absent' ? 'destructive' : 'outline'}
                        size="sm"
                        onClick={() => onMark(student.id, 'absent')}
                        className="h-7 text-xs"
                        aria-label={`Mark ${student.name} as absent`}
                      >
                        <UserX className="h-3 w-3" />
                        <span className="hidden sm:inline">Absent</span>
                      </Button>

                      <AlertDialog>
                        <AlertDialogTrigger asChild>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-7 w-7 text-muted-foreground hover:text-destructive"
                            aria-label={`Delete student ${student.name}`}
                          >
                            <Trash2 className="h-3 w-3" />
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
                              onClick={() => handleDelete(student)}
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
