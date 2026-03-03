'use client'

/**
 * AddStudentForm
 * Form to add a new student with name and roll number.
 * Validates input and prevents duplicate roll numbers.
 */

import { useState, type FormEvent } from 'react'
import { UserPlus } from 'lucide-react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'

interface AddStudentFormProps {
  onAdd: (name: string, rollNumber: string) => { success: boolean; error?: string }
}

export function AddStudentForm({ onAdd }: AddStudentFormProps) {
  const [name, setName] = useState('')
  const [rollNumber, setRollNumber] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  function handleSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    setSuccess('')

    const result = onAdd(name, rollNumber)
    if (result.success) {
      setSuccess(`Student "${name.trim()}" added successfully!`)
      setName('')
      setRollNumber('')
      setTimeout(() => setSuccess(''), 3000)
    } else {
      setError(result.error || 'Failed to add student.')
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <UserPlus className="h-4 w-4 text-primary" />
          Add New Student
        </CardTitle>
        <CardDescription>Enter the student name and unique roll number.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Input
              type="text"
              placeholder="Student Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              aria-label="Student name"
              className="flex-1"
            />
            <Input
              type="text"
              placeholder="Roll Number"
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              aria-label="Roll number"
              className="flex-1 sm:max-w-[180px]"
            />
            <Button type="submit" size="default">
              <UserPlus className="h-4 w-4" />
              <span className="hidden sm:inline">Add Student</span>
              <span className="sm:hidden">Add</span>
            </Button>
          </div>

          {error && (
            <p className="text-sm font-medium text-destructive" role="alert">
              {error}
            </p>
          )}
          {success && (
            <p className="text-sm font-medium text-success" role="status">
              {success}
            </p>
          )}
        </form>
      </CardContent>
    </Card>
  )
}
