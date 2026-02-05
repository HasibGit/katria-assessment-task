# Katria Assessment Task

A lightweight **Angular 21** project demonstrating an order management dashboard and analytics page. Built with **Angular Material**, **Reactive Forms**, and modern Angular signals for state management.

---

## Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [Usage](#usage)

---

## Features

- **Orders Dashboard**
  - View all orders in a paginated table.
  - Filter orders by date, status, payment method, and search query.
  - Click an order to view detailed information in a drawer.
  - Enhanced UI with Angular Material components

- **Order Details Drawer**
  - Shows order info: ID, status, total, payment method.
  - Customer info and ordered items with formatted tables.
  - Clean, responsive design.

- **Analytics Page**
  - Filter completed orders by year and month.
  - View daily revenue summaries.
  - Easily extendable for future analytics features.

- **Reactive Filters**
  - Filters update the table in real-time using Angular reactive forms and signals.

- **Performance Centric**
  - Both orders and analytics table using deferred rendering and trackBy for maximum ui optimization

---

## Tech Stack

- **Framework:** Angular 21
- **UI Components:** Angular Material, Angular CDK
- **State Management:** Angular signals and computed values
- **Forms:** Reactive Forms
- **TypeScript:** v5.9.x
- **Build Tool:** Angular CLI

---

## Project Structure

src/
├── app/
│ ├── components/
│ │ ├── orders/
│ │ │ ├── orders.ts
│ │ │ ├── orders.html
│ │ │ ├── orders.scss
│ │ ├── order-details/
│ │ │ ├── order-details.ts
│ │ │ ├── order-details.html
│ │ │ ├── order-details.scss
│ │ ├── orders-filters/
│ │ │ ├── orders-filters.ts
│ │ │ ├── orders-filters.html
│ │ │ ├── orders-filters.scss
│ │ ├── analytics/
│ │ │ ├── analytics.ts
│ │ │ ├── analytics.html
│ │ │ ├── analytics.scss
│ │ ├── navbar/
│ │ │ ├── navbar.ts
│ │ │ ├── navbar.html
│ │ │ ├── navbar.scss
│ ├── enums/
│ │ ├── order.enum.ts
│ ├── interfaces/
│ │ ├── order.interface.ts
│ ├── services/
│ │ ├── order.service.ts
├── assets/
├── environments/
├── index.html

--

## Setup & Installation

1. **Clone the repository**

   ```bash
   git clone <repository_url>
   cd katria-assessment-task

   ```

2. **Install dependencies**

   ```bash
   npm install

   ```

3. **Run the project**
   ```bash
   npm start
   ```

## Usage

**Orders Page**

- Select filters from the sidebar or top bar to filter orders.

- Click an order to open the details drawer.

- View customer info and items neatly organized in cards and tables.

**Analytics Page**

- Choose a year and month to view revenue statistics.

- Daily revenue is calculated from completed orders automatically.
