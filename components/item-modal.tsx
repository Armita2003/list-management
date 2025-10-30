"use client"

import type React from "react"

import { useEffect, useState } from "react"
import type { Item } from "@/app/page"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface ItemModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (title: string, subtitle: string) => void
  initialData?: Item | null
}

export function ItemModal({ isOpen, onClose, onSubmit, initialData }: ItemModalProps) {
  const [title, setTitle] = useState("")
  const [subtitle, setSubtitle] = useState("")
  const [errors, setErrors] = useState<{ title?: string; subtitle?: string }>({})

  useEffect(() => {
    if (isOpen) {
      if (initialData) {
        setTitle(initialData.title)
        setSubtitle(initialData.subtitle)
      } else {
        setTitle("")
        setSubtitle("")
      }
      setErrors({})
    }
  }, [isOpen, initialData])

  const validate = () => {
    const newErrors: { title?: string; subtitle?: string } = {}

    if (!title.trim()) {
      newErrors.title = "Title is required"
    } else if (title.trim().length < 3) {
      newErrors.title = "Title must be at least 3 characters"
    }

    if (!subtitle.trim()) {
      newErrors.subtitle = "Subtitle is required"
    } else if (subtitle.trim().length < 3) {
      newErrors.subtitle = "Subtitle must be at least 3 characters"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (validate()) {
      onSubmit(title.trim(), subtitle.trim())
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{initialData ? "Edit Item" : "Create New Item"}</DialogTitle>
          <DialogDescription>
            {initialData
              ? "Update the details of your item below."
              : "Add a new item to your list. Fill in the details below."}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit}>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label htmlFor="title">
                Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="Enter item title"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className={errors.title ? "border-destructive" : ""}
              />
              {errors.title && <p className="text-sm text-destructive">{errors.title}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="subtitle">
                Subtitle <span className="text-destructive">*</span>
              </Label>
              <Input
                id="subtitle"
                placeholder="Enter item subtitle"
                value={subtitle}
                onChange={(e) => setSubtitle(e.target.value)}
                className={errors.subtitle ? "border-destructive" : ""}
              />
              {errors.subtitle && <p className="text-sm text-destructive">{errors.subtitle}</p>}
            </div>
          </div>

          <DialogFooter>
            <Button type="button" variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit">{initialData ? "Update" : "Create"}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
