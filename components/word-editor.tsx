"use client"

import { useState, useRef, useCallback } from "react"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import {
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Link2,
  ImageIcon,
  Table,
  FileText,
  Download,
  Printer,
  Undo,
  Redo,
  Strikethrough,
  Subscript,
  Superscript,
  ChevronDown,
  FileDown,
  Save,
} from "lucide-react"

export function WordEditor() {
  const [content, setContent] = useState("")
  const [fontSize, setFontSize] = useState("16")
  const [fontFamily, setFontFamily] = useState("Arial")
  const [documentName, setDocumentName] = useState("Untitled Document")
  const editorRef = useRef<HTMLDivElement>(null)

  const executeCommand = useCallback((command: string, value?: string) => {
    document.execCommand(command, false, value)
    editorRef.current?.focus()
  }, [])

  const insertTable = useCallback(() => {
    const rows = prompt("Enter number of rows:", "3")
    const cols = prompt("Enter number of columns:", "3")

    if (rows && cols) {
      let tableHTML =
        '<table border="1" cellpadding="8" cellspacing="0" style="border-collapse: collapse; width: 100%; margin: 10px 0;">'
      for (let i = 0; i < Number.parseInt(rows); i++) {
        tableHTML += "<tr>"
        for (let j = 0; j < Number.parseInt(cols); j++) {
          tableHTML += '<td style="border: 1px solid #ddd; padding: 8px;">Cell</td>'
        }
        tableHTML += "</tr>"
      }
      tableHTML += "</table>"
      document.execCommand("insertHTML", false, tableHTML)
    }
  }, [])

  const insertImage = useCallback(() => {
    const url = prompt("Enter image URL:")
    if (url) {
      document.execCommand("insertImage", false, url)
    }
  }, [])

  const insertLink = useCallback(() => {
    const url = prompt("Enter URL:")
    if (url) {
      document.execCommand("createLink", false, url)
    }
  }, [])

  const handleExport = (format: "html" | "txt") => {
    const element = editorRef.current
    if (!element) return

    let content = ""
    let mimeType = ""
    let extension = ""

    if (format === "html") {
      content = element.innerHTML
      mimeType = "text/html"
      extension = "html"
    } else {
      content = element.innerText
      mimeType = "text/plain"
      extension = "txt"
    }

    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = `${documentName}.${extension}`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handlePrint = () => {
    const element = editorRef.current
    if (!element) return

    const printWindow = window.open("", "", "height=600,width=800")
    if (printWindow) {
      printWindow.document.write("<html><head><title>Print</title>")
      printWindow.document.write("<style>body { font-family: Arial, sans-serif; padding: 20px; }</style>")
      printWindow.document.write("</head><body>")
      printWindow.document.write(element.innerHTML)
      printWindow.document.write("</body></html>")
      printWindow.document.close()
      printWindow.print()
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      {/* Menu Bar */}
      <div className="flex items-center gap-1 border-b bg-card px-4 py-1.5">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8">
              File <ChevronDown className="ml-1 h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => setContent("")}>
              <FileText className="mr-2 h-4 w-4" />
              New Document
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport("html")}>
              <Download className="mr-2 h-4 w-4" />
              Download as HTML
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => handleExport("txt")}>
              <FileDown className="mr-2 h-4 w-4" />
              Download as Text
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handlePrint}>
              <Printer className="mr-2 h-4 w-4" />
              Print
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8">
              Edit <ChevronDown className="ml-1 h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={() => executeCommand("undo")}>
              <Undo className="mr-2 h-4 w-4" />
              Undo
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => executeCommand("redo")}>
              <Redo className="mr-2 h-4 w-4" />
              Redo
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => executeCommand("selectAll")}>
              <FileText className="mr-2 h-4 w-4" />
              Select All
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="sm" className="h-8">
              Insert <ChevronDown className="ml-1 h-3 w-3" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start">
            <DropdownMenuItem onClick={insertImage}>
              <ImageIcon className="mr-2 h-4 w-4" />
              Image
            </DropdownMenuItem>
            <DropdownMenuItem onClick={insertTable}>
              <Table className="mr-2 h-4 w-4" />
              Table
            </DropdownMenuItem>
            <DropdownMenuItem onClick={insertLink}>
              <Link2 className="mr-2 h-4 w-4" />
              Link
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="ml-auto flex items-center gap-2">
          <input
            type="text"
            value={documentName}
            onChange={(e) => setDocumentName(e.target.value)}
            className="h-8 rounded border bg-background px-3 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            placeholder="Document name"
          />
          <Button variant="ghost" size="sm" className="h-8">
            <Save className="mr-2 h-4 w-4" />
            Save
          </Button>
        </div>
      </div>

      {/* Toolbar */}
      <div className="border-b bg-card px-4 py-2">
        <div className="flex flex-wrap items-center gap-2">
          {/* Undo/Redo */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => executeCommand("undo")} title="Undo">
              <Undo className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => executeCommand("redo")} title="Redo">
              <Redo className="h-4 w-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-8" />

          {/* Font Family */}
          <Select
            value={fontFamily}
            onValueChange={(value) => {
              setFontFamily(value)
              executeCommand("fontName", value)
            }}
          >
            <SelectTrigger className="h-8 w-[140px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Arial">Arial</SelectItem>
              <SelectItem value="Times New Roman">Times New Roman</SelectItem>
              <SelectItem value="Courier New">Courier New</SelectItem>
              <SelectItem value="Georgia">Georgia</SelectItem>
              <SelectItem value="Verdana">Verdana</SelectItem>
              <SelectItem value="Comic Sans MS">Comic Sans MS</SelectItem>
            </SelectContent>
          </Select>

          {/* Font Size */}
          <Select
            value={fontSize}
            onValueChange={(value) => {
              setFontSize(value)
              executeCommand("fontSize", "7")
              const selection = window.getSelection()
              if (selection && selection.rangeCount > 0) {
                const range = selection.getRangeAt(0)
                const span = document.createElement("span")
                span.style.fontSize = value + "px"
                range.surroundContents(span)
              }
            }}
          >
            <SelectTrigger className="h-8 w-[80px]">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="12">12</SelectItem>
              <SelectItem value="14">14</SelectItem>
              <SelectItem value="16">16</SelectItem>
              <SelectItem value="18">18</SelectItem>
              <SelectItem value="20">20</SelectItem>
              <SelectItem value="24">24</SelectItem>
              <SelectItem value="28">28</SelectItem>
              <SelectItem value="32">32</SelectItem>
              <SelectItem value="36">36</SelectItem>
            </SelectContent>
          </Select>

          <Separator orientation="vertical" className="h-8" />

          {/* Text Formatting */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => executeCommand("bold")} title="Bold">
              <Bold className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("italic")}
              title="Italic"
            >
              <Italic className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("underline")}
              title="Underline"
            >
              <Underline className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("strikeThrough")}
              title="Strikethrough"
            >
              <Strikethrough className="h-4 w-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-8" />

          {/* Script */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("subscript")}
              title="Subscript"
            >
              <Subscript className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("superscript")}
              title="Superscript"
            >
              <Superscript className="h-4 w-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-8" />

          {/* Text Color */}
          <input
            type="color"
            className="h-8 w-12 cursor-pointer rounded border"
            onChange={(e) => executeCommand("foreColor", e.target.value)}
            title="Text Color"
          />

          {/* Highlight */}
          <input
            type="color"
            className="h-8 w-12 cursor-pointer rounded border"
            onChange={(e) => executeCommand("backColor", e.target.value)}
            title="Highlight Color"
          />

          <Separator orientation="vertical" className="h-8" />

          {/* Alignment */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("justifyLeft")}
              title="Align Left"
            >
              <AlignLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("justifyCenter")}
              title="Align Center"
            >
              <AlignCenter className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("justifyRight")}
              title="Align Right"
            >
              <AlignRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("justifyFull")}
              title="Justify"
            >
              <AlignJustify className="h-4 w-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-8" />

          {/* Lists */}
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("insertUnorderedList")}
              title="Bullet List"
            >
              <List className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => executeCommand("insertOrderedList")}
              title="Numbered List"
            >
              <ListOrdered className="h-4 w-4" />
            </Button>
          </div>

          <Separator orientation="vertical" className="h-8" />

          {/* Insert Options */}
          <div className="flex items-center gap-1">
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={insertLink} title="Insert Link">
              <Link2 className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={insertImage} title="Insert Image">
              <ImageIcon className="h-4 w-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8" onClick={insertTable} title="Insert Table">
              <Table className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Editor Area */}
      <div className="flex-1 overflow-auto bg-muted/30 p-8">
        <div className="mx-auto max-w-4xl">
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            className="min-h-[800px] rounded-lg border bg-card p-16 shadow-sm focus:outline-none focus:ring-2 focus:ring-ring"
            style={{
              fontFamily: fontFamily,
              fontSize: fontSize + "px",
              lineHeight: "1.6",
            }}
            onInput={(e) => setContent(e.currentTarget.innerHTML)}
          >
            <h1 style={{ fontSize: "32px", fontWeight: "bold", marginBottom: "16px" }}>
              Start typing your document...
            </h1>
            <p>This is a powerful word editor with all the features you need:</p>
            <ul>
              <li>Text formatting (bold, italic, underline, strikethrough)</li>
              <li>Font family and size selection</li>
              <li>Text alignment options</li>
              <li>Bullet and numbered lists</li>
              <li>Insert images, links, and tables</li>
              <li>Color and highlighting</li>
              <li>Export to HTML or text</li>
              <li>Print functionality</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
