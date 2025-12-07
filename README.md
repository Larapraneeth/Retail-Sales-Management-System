📌 Retail Sales Management System

A web-based dashboard to search, filter, sort and analyze retail sales transactions.
Built for the TruEstate Full-Stack Assignment based on the provided CSV dataset and Figma design.

🚀 Features
🔍 Search

Search by customer name

Search by phone number

🎯 Filters

Region

Gender

Product category

Payment method

↕ Sorting

Date

Quantity

Customer name

📄 Pagination

Page navigation

Shows total number of records

🧾 Records included

Date

Customer

Phone

Region

Product

Category

Quantity

Final Amount

Payment Method

🧠 Tech Stack
Frontend

React

Vite

CSS

Backend

Node.js

Express

CSV Parser

🗂️ Project Structure
Retail-Sales-Management-System/
 ┣ backend/
 ┃ ┣ data/ ← CSV file goes here (not committed)
 ┃ ┣ src/
 ┣ frontend/
 ┃ ┣ src/
 ┣ README.md

⚙️ How to Run
Backend
cd backend
npm install
npm run dev


Backend runs on:

http://localhost:4000


Test:

http://localhost:4000/health

Frontend
cd frontend
npm install
npm run dev


Frontend runs on:

http://localhost:5173

🔌 API

GET

/api/sales


Supports:

?search=
?region=
?gender=
?productCategory=
?paymentMethod=
?sortBy=
?sortOrder=
?page=


Example:

/api/sales?search=john&region=South&sortBy=date&page=2

🎨 UI / Design

The UI design is built based on the Figma link shared in the assignment document.
Colors, layout, and UX inspired from the Figma mockups.

📎 Dataset note ⚠️

The original CSV file is very large (~200MB) and cannot be uploaded to GitHub (GitHub max file size = 100MB).

Please place the CSV manually in:
backend/data/sales_data.csv


This project will automatically load it on startup.

📦 Scripts
Backend
npm run dev
npm start

Frontend
npm run dev
npm run build
