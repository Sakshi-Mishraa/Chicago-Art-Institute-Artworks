# Art Institute Artwork Data Table

## Overview
This is a React + TypeScript application that displays artwork data from the **Art Institute of Chicago API**.  
It uses **PrimeReact DataTable** with **server-side pagination** and **persistent row selection**.

---

## Features
- Fetches data from the Art Institute of Chicago API  
- Built using **Vite + React + TypeScript**  
- Displays required fields: `title`, `place_of_origin`, `artist_display`, `inscriptions`, `date_start`, and `date_end`  
- Implements **server-side pagination** (fetches data page by page)  
- Allows **row selection** with checkboxes  
- Supports **Select All / Deselect All** on the current page  
- Includes **custom row selection overlay panel**  
- Maintains **persistent row selection** when switching pages  

---

## Tech Stack
- **React** (with Vite)
- **TypeScript**
- **PrimeReact**
- **Axios / Fetch API**
- **React Hooks (useState, useEffect)**
