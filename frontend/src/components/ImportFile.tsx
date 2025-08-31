"use client"
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogClose,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

type ImportFileProps = {
  onImported: (pictures: any[]) => void;
}

export function ImportFile({ onImported }: ImportFileProps) {
  const [file, setFile] = useState<File | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleImport = async () => {
    if (!file) {
      alert ("Please select a file");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try{
      const res = await fetch("http://localhost:5000/api/import", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        throw new Error("Failed to import file");
      }

      const data = await res.json();
      if(data.success) {
        onImported(data.scheme.pictures);
      }
    } catch (error) {
      console.error(error);
      alert("Error importing file");
    }
  }

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant = "ghost" className="px-2 py-1 text-xs h-auto min-h-0">Import</Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Import File</DialogTitle>
          <DialogDescription>
            Select a JSON file to import the design.
          </DialogDescription>
        </DialogHeader>

        <div>
          <Input type="file" accept=".json" onChange={handleFileChange} />
        </div>

        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button onClick={handleImport}>Import</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}