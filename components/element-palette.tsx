"use client"

import { Button } from "@/components/ui/button"
import { Type, Square, Circle } from "lucide-react"

interface ElementPaletteProps {
  onAddElement: (type: string) => void
}

export function ElementPalette({ onAddElement }: ElementPaletteProps) {
  const elements = [
    {
      type: "heading",
      icon: Type,
      label: "Heading",
      html: '<h1 class="slide-element" style="font-size: 48px; font-weight: bold; color: #4A5568; margin: 20px 0;">New Heading</h1>',
    },
    {
      type: "text",
      icon: Type,
      label: "Text",
      html: '<p class="slide-element" style="font-size: 18px; color: #4A5568; margin: 10px 0;">New text paragraph</p>',
    },
    {
      type: "box",
      icon: Square,
      label: "Box",
      html: '<div class="slide-element" style="width: 200px; height: 150px; background: #4A90C8; border-radius: 8px; margin: 20px 0;"></div>',
    },
    {
      type: "circle",
      icon: Circle,
      label: "Circle",
      html: '<div class="slide-element" style="width: 150px; height: 150px; background: #4A90C8; border-radius: 50%; margin: 20px 0;"></div>',
    },
  ]

  return (
    <div className="space-y-2 p-4">
      <h3 className="text-sm font-semibold text-zinc-300 mb-4">Add Elements</h3>
      {elements.map((element) => (
        <Button
          key={element.type}
          variant="outline"
          className="w-full justify-start gap-2 bg-zinc-950/80 border-neutral-200/20 text-zinc-300 hover:bg-zinc-800/80 hover:text-zinc-50"
          onClick={() => onAddElement(element.html)}
        >
          <element.icon className="w-4 h-4" />
          {element.label}
        </Button>
      ))}
    </div>
  )
}
