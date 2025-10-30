# List Management Interface

A modern, interactive list management application built with Next.js 16, React 19, and Tailwind CSS. This application provides a clean interface for creating, reading, updating, deleting, and reordering list items.

## Features

- **Create Items**: Add new items with title and subtitle
- **Edit Items**: Update existing item details
- **Delete Items**: Remove items from the list
- **Drag & Drop Reordering**: Reorder items by dragging them up or down
- **Form Validation**: Ensures data integrity with minimum character requirements
- **Responsive Design**: Works seamlessly across all device sizes
- **Empty State**: Helpful UI when no items exist
- **Hover Interactions**: Smooth transitions and visual feedback

## Project Structure

\`\`\`
├── app/
│   ├── page.tsx          # Main application page with state management
│   ├── layout.tsx        # Root layout component
│   └── globals.css       # Global styles and Tailwind configuration
├── components/
│   ├── list-item.tsx     # Individual list item component
│   └── item-modal.tsx    # Modal for creating/editing items
└── README.md             # This file
\`\`\`

## Core Components

### 1. Main Page (`app/page.tsx`)

The main application component that manages the entire list state and orchestrates all CRUD operations.

**State Management:**
- `items`: Array of all list items
- `isModalOpen`: Controls modal visibility
- `editingItem`: Tracks which item is being edited (null for create mode)
- `draggedIndex`: Tracks the currently dragged item during reordering

**Key Functions:**

- `handleCreate(title, subtitle)`: Creates a new item with a unique ID and timestamp
- `handleEdit(title, subtitle)`: Updates an existing item's title and subtitle
- `handleDelete(id)`: Removes an item from the list
- `openCreateModal()`: Opens the modal in create mode
- `openEditModal(item)`: Opens the modal in edit mode with pre-filled data
- `closeModal()`: Closes the modal and resets editing state
- `handleDragStart(index)`: Initiates drag operation
- `handleDragOver(e, index)`: Handles item reordering during drag
- `handleDragEnd()`: Completes drag operation

**Data Structure:**
\`\`\`typescript
interface Item {
  id: string          // Unique identifier (UUID)
  title: string       // Item title (min 3 characters)
  subtitle: string    // Item subtitle (min 3 characters)
  createdAt: Date     // Creation timestamp
}
\`\`\`

### 2. List Item Component (`components/list-item.tsx`)

Displays individual list items with drag handle and action buttons.

**Props:**
- `item`: The item data to display
- `onEdit`: Callback function when edit button is clicked
- `onDelete`: Callback function when delete button is clicked
- `isDragging`: Boolean indicating if this item is currently being dragged
- `dragHandleProps`: Props to be spread on the drag handle element

**Features:**
- **Drag Handle**: Grip icon (visible on hover) for reordering
- **Date Formatting**: Displays creation date in readable format
- **Action Buttons**: Edit and delete buttons (visible on hover)
- **Visual Feedback**: Opacity changes during drag, shadow on hover

**UI Elements:**
- Grip icon (left side) - for dragging
- Title and creation date
- Subtitle
- Edit button (pencil icon)
- Delete button (trash icon)

### 3. Item Modal Component (`components/item-modal.tsx`)

A reusable modal dialog for both creating and editing items.

**Props:**
- `isOpen`: Controls modal visibility
- `onClose`: Callback when modal should close
- `onSubmit`: Callback with validated title and subtitle
- `initialData`: Optional item data for edit mode

**Features:**
- **Dual Mode**: Works for both create and edit operations
- **Form Validation**: 
  - Both fields are required
  - Minimum 3 characters for title and subtitle
  - Real-time error messages
- **Auto-population**: Pre-fills form when editing
- **Keyboard Support**: Submit with Enter, close with Escape

**Validation Rules:**
\`\`\`typescript
- Title: Required, minimum 3 characters
- Subtitle: Required, minimum 3 characters
- Whitespace is trimmed before validation
\`\`\`

## How It Works

### Creating an Item

1. User clicks "Create Item" button
2. Modal opens in create mode (empty form)
3. User enters title and subtitle
4. Form validates input (min 3 characters each)
5. On submit, new item is created with:
   - Unique UUID
   - Current timestamp
   - User-provided title and subtitle
6. Item is added to the top of the list
7. Modal closes

### Editing an Item

1. User hovers over an item to reveal action buttons
2. User clicks the edit button (pencil icon)
3. Modal opens in edit mode with pre-filled data
4. User modifies title and/or subtitle
5. Form validates input
6. On submit, item is updated in the list
7. Modal closes

### Deleting an Item

1. User hovers over an item to reveal action buttons
2. User clicks the delete button (trash icon)
3. Item is immediately removed from the list
4. No confirmation dialog (instant deletion)

### Reordering Items

1. User hovers over an item to reveal the grip handle
2. User clicks and holds the grip handle
3. User drags the item up or down
4. As the item is dragged over other items, they reposition
5. Visual feedback shows the dragged item with reduced opacity
6. User releases to drop the item in the new position
7. List order is updated

**Drag & Drop Implementation:**
- Uses native HTML5 drag and drop API
- `draggable` attribute enables dragging
- `onDragStart`: Records the index of the dragged item
- `onDragOver`: Calculates new position and reorders array
- `onDragEnd`: Clears drag state
- Real-time reordering as you drag (not just on drop)

## Styling

The application uses Tailwind CSS with a custom design system:

**Color Palette:**
- Background colors for light/dark mode support
- Foreground colors for text
- Muted colors for secondary text
- Border colors for subtle dividers
- Destructive colors for delete actions

**Key Design Patterns:**
- Flexbox for layouts
- Gap utilities for spacing
- Hover states for interactive elements
- Transition utilities for smooth animations
- Group hover for coordinated hover effects
- Opacity transitions for show/hide effects

## Technical Details

**Framework & Libraries:**
- Next.js 16 (App Router)
- React 19.2
- TypeScript
- Tailwind CSS v4
- Lucide React (icons)

**State Management:**
- React useState hooks
- Client-side only (no persistence)
- All state managed in the main page component

**Data Flow:**
1. User interaction triggers event handler
2. Event handler updates state
3. React re-renders affected components
4. UI reflects new state

**Performance Considerations:**
- Client-side rendering for interactive features
- Efficient re-renders with proper key usage
- Minimal prop drilling (max 2 levels)
- No unnecessary re-renders during drag operations

## Usage

The application is ready to use out of the box. Simply:
1. Click "Create Item" to add your first item
2. Fill in the title and subtitle
3. Click "Create" to add it to the list
4. Hover over items to see edit/delete buttons
5. Drag items by the grip handle to reorder
6. Click edit to modify or delete to remove

No setup or configuration required!
