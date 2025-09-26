# 🎯 Video Proctoring System - Focus & Object Detection

A simple yet comprehensive video proctoring system that detects focus violations and unauthorized items during online interviews.

## ✨ What It Does

### 🔍 Core Detection Features
- **Focus Detection**: Detects when candidates look away from screen >5 seconds
- **Face Detection**: Monitors face absence >10 seconds  
- **Object Detection**: Identifies phones, books, and unauthorized devices
- **Multiple Face Detection**: Detects unauthorized persons in frame
- **Real-time Alerts**: Instant notifications for violations
- **Integrity Scoring**: Dynamic scoring (100 - deductions)

### 📊 Reporting Features
- **Session Reports**: Detailed analysis with event timeline
- **Export Functionality**: Download reports as text files
- **Statistics Dashboard**: Overview of all sessions
- **Filter Options**: View sessions by integrity score

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Requirements
- **Node.js**: Download from [nodejs.org](https://nodejs.org)
- **MongoDB**: Use local MongoDB or [MongoDB Atlas](https://mongodb.com/cloud/atlas)

### Step 2: Setup Project
```bash
# 1. Install dependencies
npm install
cd client && npm install && cd ..

# 2. Environment (project root .env)
copy env.example .env  # Windows
# or
cp env.example .env    # macOS/Linux

# 3. Build frontend (for production serve)
cd client && npm run build && cd ..

# 4. Run application (two terminals during development)
npm start                 # backend at http://localhost:5001
cd client && npm start    # frontend at http://localhost:3000
```

### Step 3: Access Application
- Open browser to `http://localhost:3000`
- Allow camera permissions
- Start testing!

## 🔧 Configuration

### Environment Variables (root `.env`)
```env
PORT=5001
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/video-proctoring
REACT_APP_API_URL=http://localhost:5001
REACT_APP_ENVIRONMENT=development
```

### Detection Thresholds

Edit `client/src/utils/faceDetection.js` to adjust:

```javascript
this.LOOKING_AWAY_THRESHOLD = 5000; // 5 seconds
this.FACE_ABSENT_THRESHOLD = 10000; // 10 seconds
this.EYE_CLOSED_THRESHOLD = 3000; // 3 seconds
```

### Object Detection

Modify `client/src/utils/objectDetection.js` to customize:

```javascript
this.CONFIDENCE_THRESHOLD = 0.5; // Detection confidence
this.targetClasses = {
  'cell phone': 'phone_detected',
  'book': 'book_detected',
  // Add more classes as needed
};
```

## 🧭 Project Scripts

From project root `package.json`:
- `npm start`: start backend (`server.js`)
- `npm run dev`: backend with nodemon
- `npm run client`: start React dev server
- `npm run build`: build React app
- `npm run install-client`: install client deps

From `client/package.json`:
- `npm start`: start React dev server (proxy to `http://localhost:5001`)
- `npm run build`: build production assets

## 📊 API Endpoints

### Sessions
- `POST /api/sessions` - Create new session
- `GET /api/sessions` - Get all sessions
- `GET /api/sessions/:id` - Get specific session

### Events
- `POST /api/events` - Log detection event

### Reports
- `GET /api/reports/:sessionId` - Generate session report

## 🗂 Data Models (MongoDB via Mongoose)

### `DetectionEvent`
```json
{
  "candidateName": "string",
  "eventType": "string",
  "timestamp": "Date",
  "duration": "Number",
  "confidence": "Number",
  "details": "string"
}
```

### `InterviewSession`
```json
{
  "candidateName": "string",
  "startTime": "Date",
  "endTime": "Date",
  "duration": "Number",
  "totalEvents": "Number",
  "focusLostCount": "Number",
  "suspiciousEventsCount": "Number",
  "integrityScore": "Number",
  "events": [DetectionEvent]
}
```

## 🧪 Testing (Manual)

- [ ] Camera access and video feed
- [ ] Face detection accuracy
- [ ] Object detection (phone, book, device)
- [ ] Focus loss detection
- [ ] Multiple face detection
- [ ] Drowsiness detection
- [ ] Event logging and alerts
- [ ] Report generation
- [ ] Session management

### Browser Compatibility

- ✅ Chrome 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

## 🐛 Troubleshooting

**Camera not working**
- Check browser permissions
- Ensure HTTPS in production
- Verify camera availability

**Detection not accurate**
- Improve lighting conditions
- Adjust camera angle
- Check detection thresholds

**MongoDB connection issues**
- Verify connection string
- Check network connectivity
- Ensure MongoDB is running

**Performance issues**
- Close unnecessary browser tabs
- Reduce video quality if needed
- Check system resources

## 📈 Performance Optimization

### Frontend
- Lazy load detection models
- Debounce event handling
- Efficient state management
- Optimize re-renders

### Backend
- Database indexing
- Connection pooling
- Efficient queries
- Caching strategies

## 🔒 Privacy & Security

**Data Protection**
- Local processing (no cloud upload)
- Secure session storage
- Encrypted connections
- GDPR-ready practices

**Camera Privacy**
- No video recording by default
- Local processing only
- User consent required
- Secure data handling

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m "Add amazing feature"`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see the `LICENSE` file for details.

## 🙏 Acknowledgments

- **Google MediaPipe** for face detection
- **TensorFlow.js** for object detection
- **React Community** for excellent tooling
- **Tailwind CSS** for styling

---

Built with ❤️ for fair and secure online interviews
