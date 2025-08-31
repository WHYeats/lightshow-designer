"use client";

import { useCallback } from "react";

const API_BASE = "http://localhost:5000/api";

export function usePictureActions(setPictures: React.Dispatch<React.SetStateAction<any[]>>) {
    const handleDelete = useCallback( async (pictureId: string) => {
        try {
            const res = await fetch(`${API_BASE}/delete_picture`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ picture_id: pictureId }),
            });
            if (!res.ok) throw new Error("Failed to delete picture");

            const updated = await res.json();
            setPictures(updated.pictures);
        } catch (err) {
            console.error("Delete failed:", err);
        }
    }, [setPictures]);

    const handleClear = useCallback(async (pictureId: string) => {
        try {
            const res = await fetch(`${API_BASE}/clear_picture`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ picture_id: pictureId }),
            });
            if (!res.ok) throw new Error("Failed to clear picture");

            const updated = await res.json();
            setPictures(updated.pictures);
        } catch (err) {
            console.error("Clear failed:", err);
        }
    }, [setPictures]);

    const handleMoveUp = useCallback(async (pictureId: string) => {
        try {
            const res = await fetch(`${API_BASE}/move_picture_up`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ picture_id: pictureId }),
            });
            if (!res.ok) throw new Error("Failed to move up");

            const updated = await res.json();
            setPictures(updated.pictures);
        } catch (err) {
            console.error("Move up failed:", err);
        }
    }, [setPictures]);

    const handleMoveDown = useCallback(async (pictureId: string) => {
        try {
            const res = await fetch(`${API_BASE}/move_picture_down`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ picture_id: pictureId }),
            });
            if (!res.ok) throw new Error("Failed to move down");

            const updated = await res.json();
            setPictures(updated.pictures);
        } catch (err) {
            console.error("Move down failed:", err);
        }
    }, [setPictures]);

    return { handleDelete, handleClear, handleMoveUp, handleMoveDown };
}