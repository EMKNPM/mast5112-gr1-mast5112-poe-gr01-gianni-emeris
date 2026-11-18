# mast5112-gr1-mast5112-poe-gr01-gianni-emeris

# Chef's Menu Manager 🍽️

A React Native & Expo mobile application designed for chefs to manage, search, filter, and analyze restaurant menu items efficiently. Built for the **Portfolio of Evidence (POE) — Part 3**.

---

## 📋 Overview

**Chef's Menu Manager** allows users to create a chef profile and manage a dynamic digital menu. Users can add new dishes, edit existing entries, delete outdated items, filter by course, search by dish name, and view real-time pricing and course distribution statistics.

---

## ✨ Key Features

### 1. Chef Profile & Navigation
* **Sign-In / Profile Creation Screen:** Validates user details (First Name, Surname, Phone Number) before granting access to the main menu dashboard.
* **Stack Navigation:** Smooth screen transitions powered by `@react-navigation/native-stack` with custom-styled headers.

### 2. Manage Menu Items (CRUD)
* **Add Dishes:** Create new menu items with Dish Name, Price (`R`), Course (`Starter`, `Main`, `Dessert`), and Description using a custom-styled `ModalDropdown`.
* **Edit & Update:** Modify existing dishes directly from the main screen; changes reflect immediately across the app.
* **Delete Items:** Remove unwanted dishes with instant recalculation of menu statistics.

### 3. Search & Course Filtering
* **Real-Time Search:** Filter displayed menu cards dynamically by typing a dish name.
* **Course Filtering:** Filter items specifically by course category (`Starter`, `Main`, `Dessert`).
* **Instant Reset:** Clear the search or course inputs at any time to restore the full menu list.

### 4. Live Menu Statistics
* **Total Menu Items:** Displays the total count of dishes in a header badge.
* **Pricing Metrics:** Automatically calculates and formats the **Total Price** and **Average Price** (`R`) of all listed items.
* **Course Breakdown:** Displays individual counts for **Starters**, **Mains**, and **Desserts**.

### 5. User Experience & Code Quality
* **Input Validation:** Prevents empty submissions on both the Sign-In and Add/Edit Dish forms with clear user error feedback.
* **Consistent UI Theme:** Cohesive dark-navy (`#03203D`), steel-blue (`#639CC5`), and crimson (`#EB2F33`) color palette across all screens.

---

## 🛠️ Tech Stack

* **Framework:** React Native (Expo)
* **Language:** TypeScript / TSX
* **Navigation:** `@react-navigation/native`, `@react-navigation/native-stack`
* **UI Components:** `react-native-safe-area-context`, `react-native-modal-dropdown`, `expo-status-bar`

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (LTS version recommended)
* [Expo CLI](https://docs.expo.dev/) or the **Expo Go** app on your iOS/Android device

### Installation

1. **Clone the repository:**
   ```bash
   git clone [https://github.com/your-username/chefs-menu-manager.git](https://github.com/your-username/chefs-menu-manager.git)
   cd chefs-menu-manager
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npx expo start -c
   ```

4. **Run the app:**
   * Scan the QR code with the **Expo Go** app (Android/iOS), or
   * Press `w` in the terminal to launch in your web browser, `a` for Android Emulator, or `i` for iOS Simulator.

---

## 📁 Project Structure

```text
my-app/
├── App.tsx                 # Main application logic, navigation, screens & styles
├── index.ts                # Entry point
├── images/
│   └── chef.png            # Chef profile avatar asset
├── package.json            # Project dependencies & scripts
└── README.md               # Project documentation
```

---

## 🎥 Video Demonstration

A 5–8 minute walkthrough demonstrating adding, editing, deleting, searching, filtering, and viewing live menu statistics can be viewed here:

* **YouTube Link (Unlisted):** `[https://youtu.be/TrTXVCKPu5U]`

---

## 📄 License

This project was developed for academic assessment purposes (2026).

## References

1.	MDN Wed Docs 2026. Array. prototype. filter(). [Online] Available at: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/filter] [Accessed 17 November 2026]. 
2.	Mozilla Contributors 2026. Number. prototype. toFixed(). [Online] Available at: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/toFixed]. 
3.	Mozilla Contributors 2026. parseFloat. Available at: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/parseFloat] [Accessed 17 November 2026]. 
4.	Mozilla Contributors 2026. String. prototype. toLowerCase(). [Online] Available at: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/String/toLowerCase] [Accessed 17 November 2026]. 
5.	React Navigation Contributors 2026. Passing parameters to routes. [Online] Available at: [https://reactnavigation.org/docs/params/] [Accessed 17 November 2026]. 
6.	Stack Overview 2026. Recursive search and filtering in a menu. [Online] Available at: [https://stackoverflow.com/questions/56233947/recursive-search-and-filtering-in-a-menu] [Accessed 17 November 2026]. 
7.	Vecteezy 2026. A cooking chef isolated on transparent background. [Online] Available at: [https://www.vecteezy.com/png/45762380-a-cooking-chef-isolated-on-transparent-background] [Accessed 17 November 2026]. 




