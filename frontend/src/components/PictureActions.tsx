"use client";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { Trash2, X, ArrowBigUp, ArrowBigDown } from "lucide-react";

interface PictureActionsProps {
  pictureId: string;
  onDelete: (id: string) => void;
  onClear: (id: string) => void;
  onMoveUp: (id: string) => void;
  onMoveDown: (id: string) => void;
}

export function PictureActions({
  pictureId,
  onDelete,
  onClear,
  onMoveUp,
  onMoveDown,
}: PictureActionsProps) {
  return (
    <div className="flex ml-2 items-end space-x-1">
      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            className="text-black rounded-full shadow flex items-center"
            onClick={() => onDelete(pictureId)}
          >
            <Trash2 size={10} />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Delete</TooltipContent>
      </Tooltip>

      <Tooltip>
        <TooltipTrigger asChild>
          <Button
            variant="outline"
            className="text-black rounded-full shadow flex items-center"
            onClick={() => onClear(pictureId)}
          >
            <X size={10} />
          </Button>
        </TooltipTrigger>
        <TooltipContent>Clear Picture</TooltipContent>
      </Tooltip>

      <Button
        variant="outline"
        className="text-black rounded-full shadow flex items-center"
        onClick={() => onMoveUp(pictureId)}
      >
        <ArrowBigUp size={10} />
      </Button>

      <Button
        variant="outline"
        className="text-black rounded-full shadow flex items-center"
        onClick={() => onMoveDown(pictureId)}
      >
        <ArrowBigDown size={10} />
      </Button>
    </div>
  );
}