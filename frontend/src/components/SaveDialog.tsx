"use Client"

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export function SaveDialog({ open, onOpenChange }: {open: boolean; onOpenChange: (open: boolean) => void}) {
    const [name, setName] = useState<string>("");
    const [path, setPath] = useState<string>("");

    const handleConfirm = async () => {
        const res = await fetch("http://localhost:5000/api/save_file", {
            method: "POST",
            headers: { "Content-Type": "application/json"},
            body: JSON.stringify({
                name: name || undefined,
                path: path || undefined,
            }),
        })

        const result = await res.json()
        if (res.ok) {
            alert("File saved successfully" + result.path)
            onOpenChange(false)
            setName("")
            setPath("")
        }   else {
            alert("Error saving file: " + result.error)
        }
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Save File</DialogTitle>
                </DialogHeader>

                <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-600">File Name</label>
                    <Input 
                        placeholder="project.json"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="text-sm text-gray-600">Save Path</label>
                    <Input
                        placeholder="./saves"
                        value={path}
                        onChange={(e) => setPath(e.target.value)}
                    />
                </div>
                
                <DialogFooter>
                    <Button onClick={handleConfirm}>Save</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}