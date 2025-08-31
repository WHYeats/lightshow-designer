import pytest
from model import Cell

def test_cell_init_default():
    c = Cell(0, 0)
    assert c.color == "gray"

def test_cell_set_color():
    c = Cell(0, 0)
    c.set_color("red")
    assert c.color == "red"

def test_cell_invalid_color():
    c = Cell(0, 0)
    try:
        c.set_color("purple")
    except ValueError as e:
        assert "Invalid color" in str(e)