"use client"

import type { Item } from "@/app/page"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { GripVertical, Pencil, Trash2 } from "lucide-react"

interface ListItemProps {
  item: Item
  onEdit: () => void
  onDelete: () => void
  isDragging?: boolean
  dragHandleProps?: any
}

export function ListItem({ item, onEdit, onDelete, isDragging, dragHandleProps }: ListItemProps) {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date)
  }

  return (
    <Card className={`group relative overflow-hidden transition-all hover:shadow-md ${isDragging ? "opacity-50" : ""}`}>
      <div className="flex items-center gap-4 p-4">
        <div
          {...dragHandleProps}
          className="cursor-grab active:cursor-grabbing opacity-0 transition-opacity group-hover:opacity-100"
        >
          <GripVertical className="h-5 w-5 text-muted-foreground" />
        </div>

        <div className="flex-1 space-y-1">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-medium text-foreground">{item.title}</h3>
            <span className="text-xs text-muted-foreground">{formatDate(item.createdAt)}</span>
          </div>
          <p className="text-sm text-muted-foreground">{item.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 opacity-0 transition-opacity group-hover:opacity-100">
          <Button
            variant="ghost"
            size="icon"
            onClick={onEdit}
            className="h-8 w-8 text-muted-foreground hover:text-gray-800"
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={onDelete}
            className="h-8 w-8 text-muted-foreground hover:text-destructive"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </Card>
  )
}
