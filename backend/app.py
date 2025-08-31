from flask import Flask, jsonify, request
from flask_cors import CORS
from model import Scheme, Picture
import os
import json

app = Flask(__name__)
CORS(app)

scheme = Scheme()

@app.route('/api/new_picture', methods=['POST'])
def new_picture():
    pic = scheme.add_picture()
    return jsonify(pic.to_dict())

@app.route("/api/all_pictures", methods=["GET"])
def all_pictures():
    return jsonify(scheme.to_dict())

@app.route("/api/set_cell_color", methods=["POST"])
def set_cell_color():
    data = request.json
    pic_id = data.get("picture_id")
    row = data.get("row")
    col = data.get("col")
    color = data.get("color")
    pic_json = scheme.set_cell_color(row, col, color, pic_id)
    return pic_json

@app.route("/api/save_file", methods=["POST"])
def save_file():
    data = request.get_json()
    filename = data.get("name")
    filepath = data.get("path")

    if not filename:
        filename = "project.json"
    
    if not filename.endswith(".json"):
        filename += ".json"
    
    if not filepath:
        filepath = "./saves"

    scheme_dict = scheme.to_dict()

    os.makedirs(filepath, exist_ok=True)
    save_path = os.path.join(filepath, filename)
    with open(save_path, "w") as f:
        json.dump(scheme_dict, f, indent=4)

    return jsonify({"message": f"Scheme saved as {filename}", "path": save_path})

@app.route("/api/export_scheme", methods=["POST"])
def export_scheme():
    data = request.get_json()
    filename = data.get("filename", "output.csv")
    scheme.export_scheme(filename)

    return jsonify({"message": f"Scheme exported as {filename}"})

@app.route("/api/delete_picture", methods=["POST"])
def delete_picture():
    data = request.get_json()
    picture_id = data.get("picture_id")
    result = scheme.delete_picture(picture_id)
    
    if isinstance(result, tuple):
        return result
    
    return jsonify(scheme.to_dict())

@app.route("/api/clear_picture", methods=["POST"])
def clear_picture():
    data = request.get_json()
    picture_id = data.get("picture_id")
    result = scheme.clear_picture(picture_id)

    if isinstance(result, tuple):
        return result
    
    return jsonify(scheme.to_dict())

@app.route("/api/move_picture_up", methods=["POST"])
def move_picture_up():
    data = request.get_json()
    picture_id = data.get("picture_id")
    result = scheme.move_picture_up(picture_id)
    
    if isinstance(result, tuple):
        return result
    
    return jsonify(scheme.to_dict())

@app.route("/api/move_picture_down", methods=["POST"])
def move_picture_down():
    data = request.get_json()
    picture_id = data.get("picture_id")
    result = scheme.move_picture_down(picture_id)

    if isinstance(result, tuple):
        return result

    return jsonify(scheme.to_dict())

@app.route("/api/import", methods=["POST"])
def import_file():
    uploaded_file = request.files["file"]
    if uploaded_file.filename.endswith(".json"):

        file_content = uploaded_file.read().decode("utf-8")
        
        data = json.loads(file_content)

        scheme.build_from_json(data)

    return jsonify({"success": True, "scheme": scheme.to_dict()})

if __name__ == '__main__':
    """
    running on http://localhost:5000
    """
    app.run(port=5000, debug=True)
