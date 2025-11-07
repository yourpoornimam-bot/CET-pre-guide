# KCET Seat Allotment Portal 2025

A complete web application for Karnataka Common Entrance Test (KCET) seat allotment system with Node.js backend and server-side rendering using EJS templates.

## Features

- ✅ Seat allotment checking with validation
- ✅ Real-time statistics display
- ✅ Server-side rendering with EJS
- ✅ Downloadable allotment letters
- ✅ Responsive design
- ✅ Mock database for testing
- ✅ Print-friendly allotment letters

## Project Structure

```
kcet-portal/
├── server.js                          # Express server
├── package.json                       # Dependencies
├── public/                           
│   └── index.html                    # Homepage
├── views/                            # EJS Templates
│   ├── result.ejs                    # Allotment result page
│   └── allotment-letter.ejs          # Printable allotment letter
└── README.md                         # This file
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)

### Step 1: Create Project Directory
```bash
mkdir kcet-portal
cd kcet-portal
```

### Step 2: Initialize Project
```bash
npm init -y
```

### Step 3: Install Dependencies
```bash
npm install express ejs body-parser
npm install --save-dev nodemon
```

### Step 4: Create Folder Structure
```bash
mkdir public views
```

### Step 5: Create Files

Create the following files with their respective content:

1. **server.js** - Main Express server file
2. **public/index.html** - Homepage with seat checking form
3. **views/result.ejs** - Allotment result template
4. **views/allotment-letter.ejs** - Printable allotment letter template

### Step 6: Run the Application

**Development mode (with auto-restart):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

The server will start at `http://localhost:3000`

## Test Credentials

Use these credentials to test the application:

| CET Number | Date of Birth | Course Type | Expected Result |
|-----------|---------------|-------------|-----------------|
| KCET2025001 | 2006-05-15 | engineering | BMS College of Engineering - CSE |
| KCET2025002 | 2006-08-22 | engineering | RV College of Engineering - ECE |
| KCET2025003 | 2006-03-10 | medical | Bangalore Medical College - MBBS |

## API Endpoints

### Frontend Routes
- `GET /` - Homepage with seat checking form
- `POST /check-allotment` - Form submission for checking allotment
- `GET /download-allotment/:cetNumber` - Download allotment letter

### API Routes
- `GET /api/statistics` - Get allotment statistics (JSON)

## Features Detail

### 1. Seat Allotment Checking
- Enter CET Number, Date of Birth, and Course Type
- Server-side validation
- Match credentials against mock database
- Display detailed allotment information

### 2. Allotment Result Page
- Candidate details (Name, CET Number, Rank)
- Allotment details (College, Branch, Round)
- Action buttons (Download, Print, Home)
- Important instructions for candidates

### 3. Allotment Letter
- Official letterhead format
- Complete candidate and allotment details
- Detailed instructions for reporting
- Print-friendly layout
- Computer-generated document notice

### 4. Statistics Display
- Round-wise seat information
- Total seats, allotted seats, vacant seats
- Real-time updates

## Customization

### Adding More Test Data
Edit `server.js` and add entries to the `allotmentDatabase` object:

```javascript
'KCET2025004': {
    name: 'Your Name',
    dob: 'YYYY-MM-DD',
    rank: 1000,
    courseType: 'engineering',
    allottedCollege: 'College Name',
    allottedBranch: 'Branch Name',
    category: 'Category',
    round: 1,
    status: 'Allotted'
}
```

### Updating Statistics
Modify the `statistics` object in `server.js`:

```javascript
const statistics = {
    round1Engineering: {
        totalSeats: 151436,
        seatsAllotted: 125813,
        vacantSeats: 25438
    }
};
```

### Styling
- Homepage styles are in `public/index.html` (embedded CSS)
- Result page styles are in `views/result.ejs`
- Letter styles are in `views/allotment-letter.ejs`

## Production Deployment

### Environment Variables
Set the following environment variables:

```bash
PORT=3000  # Server port
NODE_ENV=production
```

### Process Manager (PM2)
```bash
npm install -g pm2
pm2 start server.js --name kcet-portal
pm2 save
pm2 startup
```

### Docker Deployment
Create a `Dockerfile`:

```dockerfile
FROM node:18
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 3000
CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t kcet-portal .
docker run -p 3000:3000 kcet-portal
```

## Database Integration

To connect to a real database (MongoDB example):

```bash
npm install mongoose
```

Add to `server.js`:
```javascript
const mongoose = require('mongoose');
mongoose.connect('mongodb://localhost/kcet', {
    useNewUrlParser: true,
    useUnifiedTopology: true
});
```

## Security Considerations

For production deployment:

1. **Add Input Validation**: Use express-validator
2. **Rate Limiting**: Use express-rate-limit
3. **HTTPS**: Configure SSL certificates
4. **Environment Variables**: Use dotenv for sensitive data
5. **CORS**: Configure CORS if needed
6. **Helmet**: Add security headers

```bash
npm install express-validator express-rate-limit helmet dotenv
```

## Troubleshooting

### Port Already in Use
Change the port in `server.js`:
```javascript
const PORT = 3001; // or any available port
```

### EJS Template Not Found
Ensure views folder exists and templates are in the correct location:
```
views/
├── result.ejs
└── allotment-letter.ejs
```

### Static Files Not Loading
Check that the public folder exists and express.static is configured:
```javascript
app.use(express.static('public'));
```

## Support

For questions or issues:
- Check the console for error messages
- Verify all dependencies are installed
- Ensure Node.js version is compatible (v14+)

## License

ISC License

## Contributing

Feel free to fork and submit pull requests for improvements!

---

**Note**: This is a demonstration project with mock data. For production use, integrate with actual database and authentication systems.