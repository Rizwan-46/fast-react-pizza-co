# 🍕 Fast React Pizza Co.

A fast and responsive pizza ordering web application built with **React**, **Redux Toolkit**, and **Vite**. It features efficient shopping cart state management, GPS-based user geocoding, real-time order tracking through external APIs, and a responsive interface styled with **Tailwind CSS**. Navigation is powered by **React Router** to deliver a seamless single-page application experience.

---

## 🌐 Live Demo & Repository

- 🚀 **Live Demo:** https://eact-pizza-order.netlify.app/
- 📂 **GitHub Repository:** https://github.com/Rizwan-46/fast-react-pizza-co

---

## 📸 Screenshots

### 🏠 Home Page

<img width="2941" height="1054" alt="image" src="https://github.com/user-attachments/assets/989bc19f-9d87-4edd-85c4-30e7a0c4d12b" />


### 🍕 Pizza Menu

<img width="2919" height="1125" alt="image" src="https://github.com/user-attachments/assets/807149a6-0549-4f65-a224-17df9337f1e7" />


### 🛒 Shopping Cart

<img width="2948" height="832" alt="image" src="https://github.com/user-attachments/assets/e23f7351-3430-4383-bb4e-6a3c57ba22dc" />


### 📦 Order Tracking

<img width="2948" height="1233" alt="image" src="https://github.com/user-attachments/assets/3dd2577e-4356-4b5a-90d1-e7ca86d0c906" />

---

## ✨ Features

- 🍕 Browse pizzas fetched from an external restaurant API
- 🛒 Add, remove, and update items using Redux Toolkit
- 📍 Automatically detect the user's delivery location using the Browser Geolocation API
- 🌍 Convert coordinates into a readable address using reverse geocoding
- 📦 Track existing orders using a unique order ID
- ⚡ Fast loading and optimized performance with Vite
- 📱 Fully responsive design built with Tailwind CSS
- 🔄 Client-side routing using React Router
- 🧩 Modular feature-based project architecture

---

## 🛠️ Tech Stack

| Technology | Purpose |
|------------|---------|
| React | Frontend UI |
| Vite | Development & Build Tool |
| Redux Toolkit | Global State Management |
| React Router DOM | Client-side Routing |
| Tailwind CSS | Styling |
| Browser Geolocation API | User Location |
| External Restaurant API | Menu & Order Management |
| ESLint | Code Linting |
| Prettier | Code Formatting |

---

## 📂 Project Structure

```text
fast-react-pizza-co/
│
├── public/
│
├── screenshots/
│   ├── home.png
│   ├── menu.png
│   ├── cart.png
│   ├── order.png
│   └── demo.gif
│
├── src/
│   ├── features/
│   │   ├── cart/
│   │   ├── menu/
│   │   ├── order/
│   │   └── user/
│   │
│   ├── services/
│   │   ├── apiGeocoding.js
│   │   └── apiRestaurant.js
│   │
│   ├── ui/
│   ├── utils/
│   ├── App.jsx
│   ├── main.jsx
│   └── store.jsx
│
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

---

## 🚀 Getting Started

Follow these steps to run the project locally.

### Prerequisites

Before getting started, ensure you have the following installed:

- Node.js (v18 or later)
- npm
- Git

---

### 1. Clone the Repository

```bash
git clone https://github.com/Rizwan-46/fast-react-pizza-co.git
```

Navigate into the project directory:

```bash
cd fast-react-pizza-co
```

---

### 2. Install Dependencies

```bash
npm install
```

---

### 3. Start the Development Server

```bash
npm run dev
```

Open your browser and visit:

```
http://localhost:5173
```

---

## 📦 Production Build

Create an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

---

## 🚀 Deployment

This project is deployment-ready for **Netlify**.

### Netlify Build Settings

| Setting | Value |
|---------|-------|
| Build Command | `npm run build` |
| Publish Directory | `dist` |

After connecting the repository, Netlify will automatically build and deploy the application.

---

## 📜 Available Scripts

| Command | Description |
|----------|-------------|
| `npm run dev` | Starts the Vite development server |
| `npm run build` | Creates a production build |
| `npm run preview` | Previews the production build locally |
| `npm run lint` | Runs ESLint |

---

## 🎯 What I Learned

This project helped strengthen my understanding of:

- React component architecture
- Redux Toolkit state management
- Feature-based folder organization
- React Router navigation
- API integration
- Browser Geolocation API
- Reverse geocoding
- Asynchronous JavaScript
- Tailwind CSS
- Building scalable single-page applications

---

## 💡 Future Improvements

- 🔐 User authentication
- ❤️ Favorite pizzas
- 💳 Online payment integration
- 📜 Order history
- 🌙 Dark mode
- 📱 Progressive Web App (PWA)
- 🔔 Push notifications
- ⭐ Customer reviews and ratings

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository.

2. Create a new feature branch.

```bash
git checkout -b feature/new-feature
```

3. Commit your changes.

```bash
git commit -m "Add new feature"
```

4. Push to your branch.

```bash
git push origin feature/new-feature
```

5. Open a Pull Request.

---

## 👨‍💻 Author

**Rizwan**

- GitHub: https://github.com/Rizwan-46

---

## ⭐ Support

If you found this project helpful, consider giving it a **⭐ Star** on GitHub. It helps support the project and motivates future improvements.
