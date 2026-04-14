# Car Dekho AI 🚗✨

Car Dekho AI is an intelligent web application that recommends the best cars based on user preferences. By leveraging Google's Gemini AI, the app takes user inputs like budget, preferred brand, fuel type, and safety rating, and generates highly tailored top 3 car recommendations complete with reasoning, pros, and cons.

## 🌟 Features

- **AI-Powered Recommendations**: Uses the `gemini-2.5-flash` model to dynamically generate car recommendations.
- **Clean & Responsive UI**: Built with React and Ant Design for a modern, easy-to-use interface.
- **Detailed Insights**: Each recommendation includes a price estimate, a reason for the recommendation, and a list of pros and cons.
- **Robust Backend**: Powered by Node.js, Express, and MongoDB utilizing a clean architecture pattern (Controllers, Use Cases, Repositories).

## 🛠️ Tech Stack

### Frontend (Client)
- **React** (with Hooks)
- **Ant Design** (UI Component Library)

### Backend (Server)
- **Node.js** & **Express.js** (REST API)
- **MongoDB** & **Mongoose** (Database)
- **Google Generative AI SDK** (Gemini Integration)

---

## 🚀 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine for development and testing purposes.

### Prerequisites

Make sure you have the following installed:
- Node.js (v18 or higher recommended)
- MongoDB (Local instance or MongoDB Atlas URI)
- A Google Gemini API Key

### 1. Clone the Repository

First, clone the repository to your local machine and ensure you are on the `main` branch:

```bash
git clone https://github.com/your-username/car-dekho-ai.git
cd car-dekho-ai
git checkout main
```
*(Note: Replace the URL above with your actual Git repository URL)*

### 2. Backend Setup (Server)

Open your terminal and navigate to the `server` directory:

```bash
cd server
```

Install the backend dependencies:

```bash
npm install
```

Create a `.env` file in the root of the `server` directory and add your environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string_here
GEMINI_API_KEY=your_gemini_api_key_here
```

Start the development server:

```bash
npm run dev
```
*The server should now be running on `http://localhost:3000`.*

### 2. Frontend Setup (Client)

Open a **new** terminal window/tab and navigate to the `client` directory:

```bash
cd client
```

Install the frontend dependencies:

```bash
npm install
```

Start the frontend development server:

```bash
npm run dev
# or npm start (depending on your setup)
```
*The client should now open automatically in your browser (usually on `http://localhost:5173` or `http://localhost:3000`).*

---

## 💡 Usage

1. Open the frontend application in your browser.
2. Fill out the **Car Recommendation Form** by selecting your desired Brand, Budget, Fuel Type, and Safety Rating.
3. Click **"Get Recommendations"**.
4. Wait a few seconds while the AI processes your request.
5. View your tailored car recommendations!