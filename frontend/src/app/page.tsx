"use client";

import { useState, useEffect } from "react";
import { PictureType } from "../types";

// Import from Shadcn/ui
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

// Import Self-defined Components
import { SaveDialog } from "@/components/SaveDialog";
import { PictureActions } from "@/components/PictureActions";
import { DialogExport } from "@/components/DialogExport";
import { ImportFile } from "@/components/ImportFile";


// Import Hooks
import { usePictureActions } from "@/hooks/usePictureActions";



export default function Home() {
  const [pictures, setPictures] = useState<PictureType[]>([]);
  const [selectedColor, setSelectedColor] = useState<string>("gray");
  const [open, setOpen] = useState<boolean>(false);

  const { handleDelete, handleClear, handleMoveUp, handleMoveDown } = usePictureActions( setPictures );

  // Fetch all pictures while initialization
  useEffect(() => {
    fetch("http://localhost:5000/api/all_pictures")
      .then((res) => res.json())
      .then((data) => setPictures(data.pictures));
  }, []);

  // Clicking on "New Picture"
  const handleNewPicture = async () => {
    const res = await fetch("http://localhost:5000/api/new_picture", {
      method: "POST",
    });
    const data: PictureType = await res.json();
    setPictures([...pictures, data]);
  };

  const handleCellClick = async (pictureId: string, row: number, col: number) => {
    const res = await fetch("http://localhost:5000/api/set_cell_color",{
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({
        picture_id: pictureId,
        row,
        col,
        color: selectedColor
      }),
    })
    const updatedPic: PictureType = await res.json()

    setPictures(
      pictures.map((p) => (p.id === updatedPic.id ? updatedPic : p))
    )
  }

  return (
    <div className="min-h-screen bg-slate-700">
      {/* Top tool bar */}
      <header className="sticky top-0 z-50 bg-stone-200 p-4 shadow">
        <div className="flex items-start space-x-8 ml-4">
          { /* First Column: File Operations */ }
          <div className="flex flex-col items-start space-y-1">
            <div className="flex flex-col items-start space-y-1">
              <ImportFile onImported={(pics) => setPictures(pics)} />

              <Button variant="ghost" className="px-2 py-1 text-xs h-auto min-h-0" onClick={() => setOpen(true)}>Save</Button>
              <SaveDialog open={open} onOpenChange={setOpen} />

              <DialogExport />
            </div>
            <p className="mt-0.25 justify-end text-xs text-gray-600 self-center">File</p>
          </div>

          {/*straight division line*/}
          <div className="w-px bg-gray-900 self-stretch"></div>

          <div className="flex flex-col items-center h-full">
            <Button
              variant="ghost" 
              className="px-4 py-1 text-sm"
              onClick={handleNewPicture}
            >
              New Picture
            </Button>

          </div>
          

          {/*straight division line*/}
          <div className="w-px bg-gray-900 self-stretch"></div>

          {/* Color Selector */}
          <div className="flex items-center space-x-2">
            {/* A window to display color */}
            <div className="w-6 h-6 border flex items-center justify-center" style={{ backgroundColor: "white" }}>
              <div 
                className="w-5 h-5 border rounded" 
                style={{ backgroundColor: selectedColor }}
              />
            </div>

            {/* Right Select */}
            <Select value={selectedColor} onValueChange={setSelectedColor}>
              <SelectTrigger className="w-[120px] bg-white">
                <SelectValue placeholder="Select color" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="white">White</SelectItem>
                <SelectItem value="gray">Dark</SelectItem>
                <SelectItem value="red">Red</SelectItem>
                <SelectItem value="blue">Blue</SelectItem>
                <SelectItem value="yellow">Yellow</SelectItem>
                <SelectItem value="green">Green</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </header>

      {/* main content */}
      <main className="p-4 space-y-4 mt-2 flex flex-col items-center">
        {pictures.map((pic) => (
          <div key={pic.id} className="flex">
            
            {/* Picture itself */}
            <div className="bg-slate-800 w-[1500px] h-[330px] p-4 flex flex-col justify-center">
              {pic.cells.map((row, rIdx) => (
                <div key={rIdx} className="flex space-x-2 mb-2 justify-center">
                  {row.map((cell, cIdx) => (
                    <div
                      key={cIdx}
                      className="w-10 h-10"
                      style={{ backgroundColor: cell.color }}
                      onClick={() => handleCellClick(pic.id, rIdx, cIdx)}
                    />
                  ))}
                </div>
              ))}
            </div>

            {/* Button outside picture, right-aligned */}
            <PictureActions
              pictureId = {pic.id}
              onDelete = {handleDelete}
              onClear = {handleClear}
              onMoveUp = {handleMoveUp}
              onMoveDown = {handleMoveDown}
            />

          </div>
        ))}
      </main>
    </div>
  )
}
