from typing import List, Optional
from flask import jsonify
import uuid
from utils.export import export_scheme_to_csv

Color_Set = {"red", "green", "blue", "yellow", "white", "gray"}

class Cell:
    def __init__(self, row:int, col:int, color: str="gray"):
        self.row = row
        self.col = col
        self.color = color
        
    def set_color(self, color:str):
        if color not in Color_Set:
            raise ValueError(f"Invalid color:{color}. Must be one of {Color_Set}.")
        self.color = color

    @classmethod
    def from_json(cls, data: dict) -> "Cell":
        return cls(
            row=data["row"],
            col=data["col"],
            color=data.get("color", "gray")
        )

    def to_dict(self):
        return dict(
            row=self.row,
            col=self.col,
            color=self.color
        )

class Picture:
    """
    Each picture has a grid of 6x30 cells. The background is gray, which will be 
    implemented in frontend.
    """

    n_rows = 6
    n_cols = 30

    def __init__(self):
        self.id = str(uuid.uuid4())
        self.grid:List[List[Cell]] = [
            [Cell(r,c) for c in range(self.n_cols)]
            for r in range(self.n_rows)
        ]

    def get_cell(self, row: int, col: int) -> Cell:
        return self.grid[row][col]

    def set_cell_color(self, row:int, col:int, color:str):
        self.grid[row][col].color = color

    def reset(self):
        for row in self.grid:
            for cell in row:
                cell.set_color("gray")
    
    @classmethod
    def from_json(cls, data: dict) -> "Picture":
        pic = cls()
        pic.id = data.get("id", str(uuid.uuid4()))

        pic.grid = [
            [Cell.from_json(cell_data) for cell_data in row]
            for row in data["cells"]
        ]
        return pic

    def to_dict(self):
        return {
            "id": self.id,
            "cells": [
                [cell.to_dict() for cell in row]
                for row in self.grid
            ]
        }

class Scheme:
    """
    One Scheme is generated in a specific project, 
    containing multiple pictures.
    """

    def __init__(self):
        """
        Initialize the project
        """
        self.pictures: List[Picture] = [Picture()]
    
    def add_picture(self):
        """
        Act when clicking on the "Add Picture" button.
        """
        picture = Picture()
        self.pictures.append(picture)
        return picture
    
    def set_cell_color(self, row:int, col:int, color:str, picture_id):
        picture = next((p for p in self.pictures if p.id == picture_id), None)
        if not picture:
            return jsonify({"error": "Picture not found"}), 404
        picture.set_cell_color(row, col, color)
        return jsonify(picture.to_dict())
    
    def delete_picture(self, picture_id):
        picture = next((p for p in self.pictures if p.id == picture_id), None)
        if not picture:
            return None
        self.pictures.remove(picture)
        return True

    def clear_picture(self, picture_id):
        picture = next((p for p in self.pictures if p.id == picture_id), None)
        if not picture:
            return jsonify({"error": "Picture not found"}), 404
        picture.reset()
        return True

    def move_picture_up(self, picture_id):
        picture = next((p for p in self.pictures if p.id == picture_id), None)
        if not picture:
            return jsonify({"error": "Picture not found"}), 404
        index = self.pictures.index(picture)
        if index > 0:
            self.pictures[index], self.pictures[index - 1] = self.pictures[index - 1], self.pictures[index]
        return True

    def move_picture_down(self, picture_id):
        picture = next((p for p in self.pictures if p.id == picture_id), None)
        if not picture:
            return jsonify({"error": "Picture not found"}), 404
        index = self.pictures.index(picture)
        if index < len(self.pictures) - 1:
            self.pictures[index], self.pictures[index + 1] = self.pictures[index + 1], self.pictures[index]
        return True

    def export_scheme(self, filename):
        export_scheme_to_csv(self, filename)

    def build_from_json(self, data):
        self.pictures = [Picture.from_json(pic) for pic in data["pictures"]]

    def to_dict(self):
        return {
            "pictures": [p.to_dict() for p in self.pictures]
        }