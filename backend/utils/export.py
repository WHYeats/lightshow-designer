from cell_to_classroom_mapping import cell_to_classroom
import pandas as pd
import os

def export_scheme_to_csv(scheme, filename: str):
  # establish a mapping from classroom to windows (i.e. cells)
  classroom_map = {}
  for (r,c), classroom in cell_to_classroom.items():
    classroom_map.setdefault(classroom, []).append((r,c))

  save_dir = "./output"
  os.makedirs(save_dir, exist_ok=True)

  filepath = os.path.join(save_dir, filename)

  with open(filepath, "w", encoding="utf-8-sig", newline="") as f:
    for classroom, cells in classroom_map.items():
      data = []
      for idx, picture in enumerate(scheme.pictures):
        row = {"id": idx+1}
        for (r,c) in reversed(cells):
          row[f"({7-r},{c})"] = picture.grid[r-1][c-1].color
        data.append(row)

      df = pd.DataFrame(data)

      # write in csv
      f.write(f"{classroom}\n")
      df.to_csv(f, index=False)
    f.write(f"\n")