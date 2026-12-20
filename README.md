# StockWise - Inventory Management System

## Project Overview

StockWise is a MERN stack-based Inventory Management System designed to help small businesses manage their product inventory efficiently.

It allows users to add, view, update and delete products, monitor available stock quantities, identify low-stock and out-of-stock products, and search for products.

The application provides a dashboard that displays important inventory statistics to help users monitor their stock.

## Features

- **Dashboard:** Displays total products, low-stock products and out-of-stock products.
- **Add Products:** Add new products with name, category, price, quantity and minimum stock level.
- **View Inventory:** Display all products in a structured inventory table.
- **Update Products:** Edit existing product information.
- **Delete Products:** Remove products with a confirmation message.
- **Search Products:** Search products by name.
- **Stock Status:** Automatically identifies products as In Stock, Low Stock or Out of Stock.
- **Form Validation:** Prevents empty required fields and negative numeric values.
- **Loading Indicators:** Displays feedback while products are being fetched or saved.
- **Error Handling:** Displays messages when API requests fail.
- **Responsive Interface:** Supports desktop and smaller screen layouts.
- **Database Persistence:** Stores product information in MongoDB.
- **Category Filter:** Filter products based on their categories.
- **Low Stock Alerts:** Display products that need restocking based on minimum stock levels.

## Technologies Used

### Frontend
- React.js
- JavaScript
- HTML
- CSS
- Axios
- Vite

### Backend
- Node.js
- Express.js
- Mongoose
- MongoDB
- CORS
- dotenv

### Development Tools
- Visual Studio Code
- Code0 AI Coding Assistant
- MongoDB Compass
- Postman
- Git and GitHub

## Project Structure

```text
StockWise/
│
├── Backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── productController.js
│   ├── models/
│   │   └── Product.js
│   ├── routes/
│   │   └── productRoutes.js
│   ├── .env.example
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
├── Frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   └── package.json
│
├── screenshots/
│   ├── dashboard.png
│   ├── inventory.png
│   └── product-form.png
│
├── .gitignore
└── README.md
```

## Demo Video

[Watch StockWise Inventory Management System Demo](https://drive.google.com/file/d/1KZ-CLi3AMJgLPab5rR8suGTgMzdTzmK2/view?usp=sharing)

## Application Architecture

StockWise follows a client-server architecture.

1. The React frontend provides the user interface.
2. Axios sends HTTP requests to the Express backend.
3. Express routes direct requests to the appropriate controller functions.
4. Controllers perform CRUD operations using Mongoose.
5. MongoDB stores product information.
6. The backend sends responses to the frontend, which updates the interface.

## Database Model

The Product collection contains the following fields:

| Field | Description |
|---|---|
| name | Product name |
| category | Product category |
| price | Product price |
| quantity | Currently available stock |
| minStock | Minimum desired stock threshold |
| description | Optional product description |
| createdAt | Record creation timestamp |
| updatedAt | Last update timestamp |

## Stock Status Logic

StockWise automatically calculates product status based on available quantity and minimum stock level.

- **In Stock:** Quantity is greater than the minimum stock level.
- **Low Stock:** Quantity is greater than zero but less than or equal to the minimum stock level.
- **Out of Stock:** Quantity is zero.

## API Endpoints

Base URL: `http://localhost:5000/api/products`

| Method | Endpoint | Description |
|---|---|---|
| GET | / | Retrieve all products |
| POST | / | Add a new product |
| PUT | /:id | Update an existing product |
| DELETE | /:id | Delete a product |

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Community Server
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/Tanishka666/StockWise-Inventory-Management-System.git
cd StockWise-Inventory-Management-System
```

### 2. Configure the Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend folder using `.env.example` as a reference.

Configure:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/stockwise
```

Start the backend:

```bash
npm run dev
```

The backend will run at `http://localhost:5000`.

### 3. Configure the Frontend

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

Open the local URL displayed by Vite, usually:

`http://localhost:5173`

Make sure MongoDB is running before starting the backend.

## Testing

The following application workflows were tested:

- Adding new products.
- Editing existing product details.
- Deleting products.
- Preventing empty required fields.
- Preventing negative price and quantity values.
- Checking low-stock and out-of-stock calculations.
- Searching for products.
- Checking database persistence after browser refresh.
- Verifying product status changes after quantity updates.
- Checking frontend and backend communication.
- Checking loading indicators and error messages.

## AI-Assisted Development Using Code0

Code0 was used as a development assistant during the development of StockWise.

### Activity 1: Backend Code Review

- Reviewed the Product model, product controller and product routes.
- Used AI assistance to understand CRUD operations, validation, HTTP status codes and potential security concerns.
- Independently evaluated the suggestions and verified the existing validation behaviour.

### Activity 2: Frontend Code Review

- Reviewed React state management, Axios requests, CRUD operations, search functionality and dashboard calculations.
- Identified opportunities to improve loading feedback and error handling.
- Evaluated the suggestions before implementing changes.

### Activity 3: Frontend Loading and User Feedback Improvements

- Used the Code0 review findings to guide improvements to loading indicators and form submission feedback.
- Implemented loading and saving states.
- Independently tested the updated application to verify that existing CRUD operations continued to work.

AI suggestions were reviewed and tested rather than accepted without verification.

## Limitations

- The current application is designed for a single-admin local inventory workflow.
- User authentication and role-based access are not implemented.
- The application does not currently include automatic purchase orders or supplier management.
- Deployment to a production hosting environment is not included.

## Future Enhancements

- User authentication and role-based access.
- Stock adjustment and restocking management.
- Inventory transaction history.
- Supplier management.
- Low-stock email notifications.
- Inventory reports and analytics.
- Cloud deployment.

## Author

**Tanishka Gandhi**

GitHub: https://github.com/Tanishka666

**Project:** StockWise - Inventory Management System
