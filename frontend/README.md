# 🎨 SmartHelpdesk Frontend

Modern React frontend for the SmartHelpdesk AI-powered IT support system.

## 📦 Features

- ✅ **Modern React 18** with Hooks
- ✅ **Beautiful UI** with custom CSS
- ✅ **Real-time Updates** from backend
- ✅ **AI Suggestions Display** with highlighting
- ✅ **Responsive Design** (mobile-friendly)
- ✅ **CRUD Operations** (Create, Read, Update, Delete)
- ✅ **Statistics Dashboard** with live counts
- ✅ **Smooth Animations** and transitions

## 🚀 Quick Start

### Prerequisites

- Node.js 14+ installed
- Backend services running on port 8080

### Installation

```powershell
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start development server
npm start
```

The app will open at **http://localhost:3000**

## 📁 Project Structure

```
frontend/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── components/         # React components
│   │   ├── Header.js       # Top navigation
│   │   ├── Header.css
│   │   ├── Stats.js        # Statistics cards
│   │   ├── Stats.css
│   │   ├── TicketList.js   # List of tickets
│   │   ├── TicketList.css
│   │   ├── TicketCard.js   # Individual ticket card
│   │   ├── TicketCard.css
│   │   ├── TicketForm.js   # Create/Edit form
│   │   ├── TicketForm.css
│   │   ├── TicketDetails.js # Ticket details view
│   │   └── TicketDetails.css
│   ├── App.js              # Main application
│   ├── App.css
│   ├── index.js            # Entry point
│   └── index.css           # Global styles
└── package.json            # Dependencies
```

## 🎯 Main Components

### 1. **Header**
- Application title and logo
- "New Ticket" button
- Gradient background

### 2. **Stats Dashboard**
- Total tickets count
- Open tickets
- In Progress tickets
- Resolved tickets
- High Priority tickets

### 3. **Ticket List**
- Scrollable list of all tickets
- Search and filter (future)
- Click to view details

### 4. **Ticket Card**
- Priority badge (LOW, MEDIUM, HIGH, CRITICAL)
- Status badge (OPEN, IN_PROGRESS, RESOLVED, CLOSED)
- AI suggestion indicator
- Time since creation

### 5. **Ticket Form**
- Title input (max 200 chars)
- Description textarea (max 2000 chars)
- Priority dropdown
- AI suggestion on creation

### 6. **Ticket Details**
- Full ticket information
- AI suggested solution highlighted
- Edit and Delete buttons
- Timeline (created/updated dates)

## 🎨 Color Scheme

```css
Primary Color: #4F46E5 (Indigo)
Secondary: #7C3AED (Purple)
Success: #10B981 (Green)
Warning: #F59E0B (Amber)
Danger: #EF4444 (Red)
Info: #3B82F6 (Blue)
```

## 🔌 API Integration

The frontend connects to the backend at `http://localhost:8080/api`

### Endpoints Used:

```
GET    /api/tickets        - Get all tickets
POST   /api/tickets        - Create ticket
GET    /api/tickets/:id    - Get specific ticket
PUT    /api/tickets/:id    - Update ticket
DELETE /api/tickets/:id    - Delete ticket
```

## 📱 Responsive Breakpoints

```css
Desktop: > 1024px  (Full layout)
Tablet:  768px - 1024px  (Stacked layout)
Mobile:  < 768px  (Single column)
```

## 🛠️ Available Scripts

```powershell
# Start development server
npm start

# Build for production
npm run build

# Run tests
npm test

# Eject configuration (not recommended)
npm run eject
```

## 🌐 Production Build

```powershell
# Build optimized production files
npm run build

# Files will be in the 'build' folder
# Deploy these files to your web server
```

## 🔧 Configuration

### Change Backend URL

Edit `package.json`:

```json
"proxy": "http://localhost:8080"
```

Or update `App.js`:

```javascript
const API_BASE_URL = 'http://your-backend-url:port/api';
```

## 🎯 Features Showcase

### ✨ AI Integration
- When creating a ticket, AI automatically generates a solution
- Displayed with special highlighting
- Powered by local Llama 3.1 model

### 📊 Live Statistics
- Real-time count updates
- Color-coded priority indicators
- Smooth animations

### 🎨 Modern UI
- Gradient backgrounds
- Card-based design
- Smooth transitions
- Hover effects
- Loading states

### 📱 Mobile Friendly
- Touch-optimized
- Responsive grid
- Adaptive layouts

## 🐛 Troubleshooting

### CORS Errors
Make sure backend is running on port 8080 and CORS is enabled.

### Cannot fetch tickets
Verify backend services are running:
- Gateway: http://localhost:8080
- Check browser console for errors

### Blank page
Check browser console for errors and ensure all dependencies are installed.

## 📝 Notes

- The frontend automatically creates tickets with AI suggestions
- All state is managed in the main App component
- Uses Axios for HTTP requests
- No Redux/Context API (simple state management)

## 🚀 Next Steps

Future enhancements:
- Search and filter tickets
- Real-time notifications
- Dark mode toggle
- User authentication
- File attachments
- Comments on tickets
- Email notifications

## 📄 License

Part of SmartHelpdesk project.

---

Built with ❤️ using React and CSS
