'use client'

/**
 * AddStudentForm
 * Collapsible form to add a new student with name and roll number.
 * Uses toast notifications for feedback.
 */

import { useState, type FormEvent } from 'react'
import { UserPlus, ChevronDown } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible'
import { toast } from 'sonner'

interface AddStudentFormProps {
  onAdd: (name: string, rollNumber: string) => { success: boolean; error?: string }
}

export function AddStudentForm({ onAdd }: AddStudentFormProps) {
  const [name, setName] = useState('')
  const [rollNumber, setRollNumber] = useState('')
  const [open, setOpen] = useState(false)

  function handleSubmit(e: FormEvent) {
    e.preventDefault()

    const result = onAdd(name, rollNumber)
    if (result.success) {
      toast.success(`Student "${name.trim()}" added`, {
        description: `Roll number: ${rollNumber.trim()}`,
      })
      setName('')
      setRollNumber('')
    } else {
      toast.error('Failed to add student', {
        description: result.error,
      })
    }
  }

  return (
    <Collapsible open={open} onOpenChange={setOpen}>
      <Card className="gap-0 py-0 overflow-hidden">
        <CollapsibleTrigger asChild>
          <button
            type="button"
            className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-accent/50 md:px-6"
          >
            <div className="flex items-center gap-2">
              <UserPlus className="h-4 w-4 text-primary" />
              <span className="text-sm font-medium text-foreground">Add New Student</span>
            </div>
            <ChevronDown
              className={`h-4 w-4 text-muted-foreground transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
            />
          </button>
        </CollapsibleTrigger>
        <CollapsibleContent>
          <CardContent className="border-t border-border px-4 py-3 md:px-6">
            <form onSubmit={handleSubmit} className="flex flex-col gap-3 sm:flex-row">
              <Input
                type="text"
                placeholder="Student name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                aria-label="Student name"
                className="flex-1"
              />
              <Input
                type="text"
                placeholder="Roll number"
                value={rollNumber}
                onChange={(e) => setRollNumber(e.target.value)}
                aria-label="Roll number"
                className="flex-1 sm:max-w-[160px]"
              />
              <Button type="submit" size="default">
                <UserPlus className="h-4 w-4" />
                <span className="hidden sm:inline">Add Student</span>
                <span className="sm:hidden">Add</span>
              </Button>
            </form>
          </CardContent>
        </CollapsibleContent>
      </Card>
    </Collapsible>
  )
}
