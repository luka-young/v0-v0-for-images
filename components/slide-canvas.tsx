"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Download, Undo, Redo } from "lucide-react"

interface SlideCanvasProps {
  content: string
  onContentChange: (content: string) => void
  onSelectionChange: (element: HTMLElement | null) => void
}

export function SlideCanvas({ content, onContentChange, onSelectionChange }: SlideCanvasProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null)
  const [selectedElement, setSelectedElement] = useState<HTMLElement | null>(null)
  const [history, setHistory] = useState<string[]>([content])
  const [historyIndex, setHistoryIndex] = useState(0)

  useEffect(() => {
    const iframe = iframeRef.current
    if (!iframe) return

    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document
    if (!iframeDoc) return

    // Initialize iframe with base styles
    iframeDoc.open()
    iframeDoc.write(`
      <!DOCTYPE html>
      <html>
        <head>
          <style>
            * { margin: 0; padding: 0; box-sizing: border-box; }
            body {
              font-family: system-ui, -apple-system, sans-serif;
              padding: 40px;
              background: white;
              min-height: 100vh;
            }
            .slide-element {
              cursor: pointer;
              transition: outline 0.2s;
            }
            .slide-element:hover {
              outline: 2px dashed #4A90C8;
              outline-offset: 4px;
            }
            .slide-element.selected {
              outline: 2px solid #4A90C8;
              outline-offset: 4px;
            }
            [contenteditable="true"] {
              outline: 2px solid #4A90C8;
              outline-offset: 4px;
            }
          </style>
        </head>
        <body>${content || '<div class="slide-element"><h1>Click to edit</h1></div>'}</body>
      </html>
    `)
    iframeDoc.close()

    // Handle element selection
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.classList.contains("slide-element")) {
        e.preventDefault()

        // Remove previous selection
        iframeDoc.querySelectorAll(".selected").forEach((el) => el.classList.remove("selected"))

        // Add selection to clicked element
        target.classList.add("selected")
        setSelectedElement(target)
        onSelectionChange(target)
      }
    }

    // Handle double-click for text editing
    const handleDoubleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.classList.contains("slide-element")) {
        e.preventDefault()
        target.contentEditable = "true"
        target.focus()
      }
    }

    // Handle blur to save changes
    const handleBlur = (e: FocusEvent) => {
      const target = e.target as HTMLElement
      if (target.contentEditable === "true") {
        target.contentEditable = "false"
        const newContent = iframeDoc.body.innerHTML
        onContentChange(newContent)
        addToHistory(newContent)
      }
    }

    iframeDoc.addEventListener("click", handleClick)
    iframeDoc.addEventListener("dblclick", handleDoubleClick)
    iframeDoc.addEventListener("blur", handleBlur, true)

    return () => {
      iframeDoc.removeEventListener("click", handleClick)
      iframeDoc.removeEventListener("dblclick", handleDoubleClick)
      iframeDoc.removeEventListener("blur", handleBlur, true)
    }
  }, [content, onContentChange, onSelectionChange])

  const addToHistory = (newContent: string) => {
    const newHistory = history.slice(0, historyIndex + 1)
    newHistory.push(newContent)
    setHistory(newHistory)
    setHistoryIndex(newHistory.length - 1)
  }

  const undo = () => {
    if (historyIndex > 0) {
      const newIndex = historyIndex - 1
      setHistoryIndex(newIndex)
      onContentChange(history[newIndex])
    }
  }

  const redo = () => {
    if (historyIndex < history.length - 1) {
      const newIndex = historyIndex + 1
      setHistoryIndex(newIndex)
      onContentChange(history[newIndex])
    }
  }

  const exportSlide = () => {
    const iframe = iframeRef.current
    if (!iframe) return

    const iframeDoc = iframe.contentDocument || iframe.contentWindow?.document
    if (!iframeDoc) return

    const html = iframeDoc.documentElement.outerHTML
    const blob = new Blob([html], { type: "text/html" })
    const url = URL.createObjectURL(blob)
    const link = document.createElement("a")
    link.href = url
    link.download = `slide-${Date.now()}.html`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex flex-col h-full">
      <div className="flex items-center justify-between p-4 border-b border-neutral-200/20 bg-zinc-900/50">
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={undo}
            disabled={historyIndex === 0}
            className="text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800/80 disabled:opacity-30"
          >
            <Undo className="w-4 h-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={redo}
            disabled={historyIndex === history.length - 1}
            className="text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800/80 disabled:opacity-30"
          >
            <Redo className="w-4 h-4" />
          </Button>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={exportSlide}
          className="text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800/80"
        >
          <Download className="w-4 h-4 mr-2" />
          Export
        </Button>
      </div>
      <div className="flex-1 bg-zinc-900/30 p-4 overflow-auto">
        <iframe ref={iframeRef} className="w-full h-full bg-white rounded-lg shadow-2xl" title="Slide Canvas" />
      </div>
    </div>
  )
}
