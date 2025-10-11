"use client"

import { useState, useEffect } from "react"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"

interface StyleEditorProps {
  selectedElement: HTMLElement | null
}

export function StyleEditor({ selectedElement }: StyleEditorProps) {
  const [fontSize, setFontSize] = useState("16")
  const [color, setColor] = useState("#000000")
  const [backgroundColor, setBackgroundColor] = useState("#ffffff")
  const [fontWeight, setFontWeight] = useState("normal")
  const [textAlign, setTextAlign] = useState("left")
  const [padding, setPadding] = useState("0")

  useEffect(() => {
    if (!selectedElement) return

    const computedStyle = window.getComputedStyle(selectedElement)
    setFontSize(Number.parseInt(computedStyle.fontSize).toString())
    setColor(rgbToHex(computedStyle.color))
    setBackgroundColor(rgbToHex(computedStyle.backgroundColor))
    setFontWeight(computedStyle.fontWeight)
    setTextAlign(computedStyle.textAlign)
    setPadding(Number.parseInt(computedStyle.padding).toString())
  }, [selectedElement])

  const rgbToHex = (rgb: string): string => {
    const result = rgb.match(/\d+/g)
    if (!result) return "#000000"
    const [r, g, b] = result.map(Number)
    return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`
  }

  const applyStyle = (property: string, value: string) => {
    if (!selectedElement) return
    selectedElement.style[property as any] = value
  }

  if (!selectedElement) {
    return (
      <div className="flex items-center justify-center h-full text-zinc-500">
        <p className="text-sm">Select an element to edit its style</p>
      </div>
    )
  }

  return (
    <div className="space-y-6 p-4">
      <div>
        <Label className="text-zinc-300 text-sm mb-2 block">Font Size</Label>
        <div className="flex items-center gap-2">
          <Slider
            value={[Number.parseInt(fontSize)]}
            onValueChange={(value) => {
              setFontSize(value[0].toString())
              applyStyle("fontSize", `${value[0]}px`)
            }}
            min={8}
            max={72}
            step={1}
            className="flex-1"
          />
          <span className="text-zinc-400 text-sm w-12 text-right">{fontSize}px</span>
        </div>
      </div>

      <div>
        <Label className="text-zinc-300 text-sm mb-2 block">Text Color</Label>
        <div className="flex items-center gap-2">
          <Input
            type="color"
            value={color}
            onChange={(e) => {
              setColor(e.target.value)
              applyStyle("color", e.target.value)
            }}
            className="w-12 h-10 p-1 bg-zinc-950 border-neutral-200/20"
          />
          <Input
            type="text"
            value={color}
            onChange={(e) => {
              setColor(e.target.value)
              applyStyle("color", e.target.value)
            }}
            className="flex-1 bg-zinc-950 border-neutral-200/20 text-zinc-50"
          />
        </div>
      </div>

      <div>
        <Label className="text-zinc-300 text-sm mb-2 block">Background Color</Label>
        <div className="flex items-center gap-2">
          <Input
            type="color"
            value={backgroundColor}
            onChange={(e) => {
              setBackgroundColor(e.target.value)
              applyStyle("backgroundColor", e.target.value)
            }}
            className="w-12 h-10 p-1 bg-zinc-950 border-neutral-200/20"
          />
          <Input
            type="text"
            value={backgroundColor}
            onChange={(e) => {
              setBackgroundColor(e.target.value)
              applyStyle("backgroundColor", e.target.value)
            }}
            className="flex-1 bg-zinc-950 border-neutral-200/20 text-zinc-50"
          />
        </div>
      </div>

      <div>
        <Label className="text-zinc-300 text-sm mb-2 block">Font Weight</Label>
        <Select
          value={fontWeight}
          onValueChange={(value) => {
            setFontWeight(value)
            applyStyle("fontWeight", value)
          }}
        >
          <SelectTrigger className="bg-zinc-950 border-neutral-200/20 text-zinc-50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-zinc-950 border-neutral-200/20">
            <SelectItem value="normal" className="text-zinc-50">
              Normal
            </SelectItem>
            <SelectItem value="bold" className="text-zinc-50">
              Bold
            </SelectItem>
            <SelectItem value="lighter" className="text-zinc-50">
              Light
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-zinc-300 text-sm mb-2 block">Text Align</Label>
        <Select
          value={textAlign}
          onValueChange={(value) => {
            setTextAlign(value)
            applyStyle("textAlign", value)
          }}
        >
          <SelectTrigger className="bg-zinc-950 border-neutral-200/20 text-zinc-50">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-zinc-950 border-neutral-200/20">
            <SelectItem value="left" className="text-zinc-50">
              Left
            </SelectItem>
            <SelectItem value="center" className="text-zinc-50">
              Center
            </SelectItem>
            <SelectItem value="right" className="text-zinc-50">
              Right
            </SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div>
        <Label className="text-zinc-300 text-sm mb-2 block">Padding</Label>
        <div className="flex items-center gap-2">
          <Slider
            value={[Number.parseInt(padding)]}
            onValueChange={(value) => {
              setPadding(value[0].toString())
              applyStyle("padding", `${value[0]}px`)
            }}
            min={0}
            max={100}
            step={4}
            className="flex-1"
          />
          <span className="text-zinc-400 text-sm w-12 text-right">{padding}px</span>
        </div>
      </div>
    </div>
  )
}
