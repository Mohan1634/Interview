const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();

// ✅ Port
const PORT = process.env.PORT || 5003;

// ✅ API URL
const API_URL = process.env.REACT_APP_API_URL || `http://localhost:${PORT}`;

// ✅ Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'client/build')));
require('dotenv').config();
// ✅ MongoDB Connection
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/video-proctoring';
console.log('MONGODB_URI env =', process.env.MONGODB_URI); // debug
console.log('Connecting to MongoDB:', mongoUri);

mongoose
  .connect(mongoUri, { dbName: 'video-proctoring' })
  .then(() => console.log('✅ Connected to MongoDB'))
  .catch((err) => console.error('❌ MongoDB connection error:', err));

// ✅ Schemas
const detectionEventSchema = new mongoose.Schema({
  candidateName: String,
  eventType: String,
  timestamp: Date,
  duration: Number,
  confidence: Number,
  details: String,
});

const DetectionEvent = mongoose.model('DetectionEvent', detectionEventSchema);

const interviewSessionSchema = new mongoose.Schema({
  candidateName: String,
  startTime: Date,
  endTime: Date,
  duration: Number,
  totalEvents: Number,
  focusLostCount: Number,
  suspiciousEventsCount: Number,
  integrityScore: Number,
  events: [detectionEventSchema],
});

const InterviewSession = mongoose.model('InterviewSession', interviewSessionSchema);

// ✅ API Routes
app.post('/api/events', async (req, res) => {
  try {
    const event = new DetectionEvent(req.body);
    await event.save();
    res.json(event);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/sessions', async (req, res) => {
  try {
    const session = new InterviewSession(req.body);
    await session.save();
    res.json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/sessions', async (req, res) => {
  try {
    const sessions = await InterviewSession.find().sort({ startTime: -1 });
    res.json(sessions);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/sessions/:id', async (req, res) => {
  try {
    const session = await InterviewSession.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }
    res.json(session);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/reports/:sessionId', async (req, res) => {
  try {
    const session = await InterviewSession.findById(req.params.sessionId);
    if (!session) {
      return res.status(404).json({ error: 'Session not found' });
    }

    const report = {
      candidateName: session.candidateName,
      interviewDuration: session.duration,
      startTime: session.startTime,
      endTime: session.endTime,
      totalEvents: session.totalEvents,
      focusLostCount: session.focusLostCount,
      suspiciousEventsCount: session.suspiciousEventsCount,
      integrityScore: session.integrityScore,
      events: session.events,
    };

    res.json(report);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Serve React app
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
