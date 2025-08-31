# Lightshow Designer 灯光表演设计器

This is a local web application for the lightshow of my high school Dalian No.24 High School, which can convert the design to the 
command table automatically.

这是给我高中灯光表演活动设计的一个可本地运行的程序，用于将设计方案转换为亮暗表。

![App Screenshot](docs/screenshot.png)

Frontend built with **React + Shadcn/ui**, backend built with **Python Flask**

前端由**React + Shadcn/ui**搭建，后端采用**Python Flask**


## Features

- Input design and visualization
- Edit pictures, including create new pictures, delete, reset and rearrange
- Save temporary project as `.json` file
- Load saved files
- Export the command table as `.csv` file

  ---

- 可视化输入设计
- 编辑图片，包括创建、删除、重置及调整顺序
- 临时保存设计为`.json`文件
- 导入保存的设计文件
- 以`.csv`格式输出所需亮暗表

## Project Structure 文件结构
```
lightshow-designer/
├─ frontend/      # 前端代码 (Next.js)
│ ├─ src/
│   ├─ components/
│   └─ app/       # 前端页面 (React)
├─ backend/       # 后端代码 (Flask)
│ ├─ app.py 
│ ├─ saves/       # 存放临时导出的JSON文件
│ └─ output/      # 存放输出的csv文件
└─ README.md
```

## 🚀 Getting Started
### Prerequisites (my dev version)

- python 3.12.0 (for backend)
- Node.js v22.14.0 (for frontend)
- npm 10.9.2 (for frontend)

### Backend Install   后端python环境安装
```bash
cd backend
python -m venv venv
# Windows
venv/Scripts/activate
pip install -r requirements.txt
```

### Frontend Install  前端运行环境安装
```bash
cd frontend
npm install
npm run build
```

### Run Backend 后端运行
```bash
cd backend
venv/Scripts/activate
python app.py
```
Backend project will run on `http://localhost:5000`.

### Run Frontend 前端运行
```bash
cd frontend
npm run dev
```
Frontend project will run on `http://localhost:3000`.

浏览器的地址栏输入`http://localhost:3000`就可以使用此应用程序。

## 🛠️ Technologies

- Frontend: Next.js, React, Shadcn/UI, Tailwind CSS

- Backend: Python, Flask