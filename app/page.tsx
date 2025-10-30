"use client"

import type React from "react"

import { useState } from "react"
import { ListItem } from "@/components/list-item"
import { ItemModal } from "@/components/item-modal"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"

export interface Item {
  id: string
  title: string
  subtitle: string
  createdAt: Date
}

export default function Home() {
  const [items, setItems] = useState<Item[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [editingItem, setEditingItem] = useState<Item | null>(null)
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null)

  const handleCreate = (title: string, subtitle: string) => {
    const newItem: Item = {
      id: crypto.randomUUID(),
      title,
      subtitle,
      createdAt: new Date(),
    }
    setItems([newItem, ...items])
    setIsModalOpen(false)
  }

  const handleEdit = (title: string, subtitle: string) => {
    if (!editingItem) return

    setItems(items.map((item) => (item.id === editingItem.id ? { ...item, title, subtitle } : item)))
    setEditingItem(null)
    setIsModalOpen(false)
  }

  const handleDelete = (id: string) => {
    setItems(items.filter((item) => item.id !== id))
  }

  const openCreateModal = () => {
    setEditingItem(null)
    setIsModalOpen(true)
  }

  const openEditModal = (item: Item) => {
    setEditingItem(item)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    setEditingItem(null)
  }

  const handleDragStart = (index: number) => {
    setDraggedIndex(index)
  }

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === index) return

    const newItems = [...items]
    const draggedItem = newItems[draggedIndex]
    newItems.splice(draggedIndex, 1)
    newItems.splice(index, 0, draggedItem)

    setItems(newItems)
    setDraggedIndex(index)
  }

  const handleDragEnd = () => {
    setDraggedIndex(null)
  }

  return (
    <main className="min-h-screen bg-background">
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-tight text-foreground">List Manager</h1>
            <p className="mt-2 text-sm text-muted-foreground">Manage your items with ease</p>
          </div>
          <Button onClick={openCreateModal} size="default">
            <Plus className="mr-2 h-4 w-4" />
            Create Item
          </Button>
        </div>

        {/* List */}

        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border border-dashed border-border bg-muted/20 py-16">
            <div className="text-center">
              <h3 className="text-lg font-medium text-foreground">No items yet</h3>
              <p className="mt-2 text-sm text-muted-foreground">Get started by creating your first item</p>
              <Button onClick={openCreateModal} className="mt-4 bg-transparent" variant="outline">
                <Plus className="mr-2 h-4 w-4" />
                Create Item
              </Button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {items.map((item, index) => (
              <div
                key={item.id}
                draggable
                onDragStart={() => handleDragStart(index)}
                onDragOver={(e) => handleDragOver(e, index)}
                onDragEnd={handleDragEnd}
              >
                <ListItem
                  item={item}
                  onEdit={() => openEditModal(item)}
                  onDelete={() => handleDelete(item.id)}
                  isDragging={draggedIndex === index}
                  dragHandleProps={{
                    onMouseDown: (e: React.MouseEvent) => e.stopPropagation(),
                  }}
                />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}

      <ItemModal
        isOpen={isModalOpen}
        onClose={closeModal}
        onSubmit={editingItem ? handleEdit : handleCreate}
        initialData={editingItem}
      />
    </main>
  )
}
