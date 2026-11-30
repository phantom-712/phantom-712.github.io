"""Copy genuine repository assets without executing the notebooks."""
import base64
import json
from pathlib import Path
import shutil

root = Path(__file__).resolve().parents[1]
workspace = root.parents[1]
destination = root / "public/assets/projects"
destination.mkdir(parents=True, exist_ok=True)

def notebook_plot(folder, cell_index, name):
    source = next((workspace / folder).rglob("*.ipynb"))
    notebook = json.loads(source.read_text(encoding="utf-8"))
    for output in notebook["cells"][cell_index].get("outputs", []):
        encoded = output.get("data", {}).get("image/png")
        if encoded:
            if isinstance(encoded, list):
                encoded = "".join(encoded)
            (destination / name).write_bytes(base64.b64decode(encoded))
            return
    raise ValueError(f"No saved plot in {source.name}, cell {cell_index}")

notebook_plot("Indian_Food_Vision-main", 37, "foodvision-loss.png")
notebook_plot("Liquid_crystal_project-main", 8, "chemberta-predictions.png")
notebook_plot("Liquid_crystal_project-main", 7, "chemberta-loss.png")
shutil.copy2(workspace / "Blender_project-main/Blender_project-main/mushroom_r1.png", destination / "mushroom.png")
cstr = workspace / "Predictive-Maintenance-of-Exothermic-CSTR-main/Predictive-Maintenance-of-Exothermic-CSTR-main"
shutil.copy2(cstr / "plots/cstr_plots.png", destination / "cstr-analysis.png")
shutil.copy2(next(cstr.rglob("evaluation_run_2.png")), destination / "cstr-evaluation.png")
print("Imported 6 original renders, plots, and evaluation figures.")
