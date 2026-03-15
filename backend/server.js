import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';
import PDFDocument from 'pdfkit';
import { writeFileSync, existsSync, readFileSync } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 10000;
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

app.use(cors());
app.use(express.json({ limit: '15mb' }));
app.use(express.urlencoded({ limit: '15mb', extended: true }));

// Load data from files
const usersFile = path.join(process.cwd(), 'users.json');
const jobsFile = path.join(process.cwd(), 'jobs.json');
const applicationsFile = path.join(process.cwd(), 'applications.json');
const offerLettersFile = path.join(process.cwd(), 'offerLetters.json');

let users = [];
let jobs = [];
let applications = [];
let offerLetters = [];

try {
  if (existsSync(usersFile)) {
    users = JSON.parse(readFileSync(usersFile, 'utf8'));
  }
} catch (error) {
  console.error('Error loading users:', error);
}

try {
  if (existsSync(jobsFile)) {
    jobs = JSON.parse(readFileSync(jobsFile, 'utf8'));
  } else {
    jobs = [
      {
        id: "1",
        title: 'Software Engineer',
        company: 'Tech Corp',
        location: 'Remote',
        salary: '$80,000 - $100,000',
        description: 'Develop and maintain web applications.',
        requirements: 'React, Node.js, TypeScript',
        postedBy: 'recruiter1',
        createdAt: new Date().toISOString()
      },
      {
        id: "2",
        title: 'Product Manager',
        company: 'Innovate Ltd',
        location: 'New York',
        salary: '$90,000 - $120,000',
        description: 'Lead product development initiatives.',
        requirements: '5+ years experience, Agile',
        postedBy: 'recruiter2',
        createdAt: new Date().toISOString()
      }
    ];
    writeFileSync(jobsFile, JSON.stringify(jobs, null, 2));
  }
} catch (error) {
  console.error('Error loading jobs:', error);
}

try {
  if (existsSync(applicationsFile)) {
    applications = JSON.parse(readFileSync(applicationsFile, 'utf8'));
  }
} catch (error) {
  console.error('Error loading applications:', error);
}

try {
  if (existsSync(offerLettersFile)) {
    offerLetters = JSON.parse(readFileSync(offerLettersFile, 'utf8'));
  }
} catch (error) {
  console.error('Error loading offer letters:', error);
}

// Function to save data
const saveUsers = () => {
  try {
    writeFileSync(usersFile, JSON.stringify(users, null, 2));
  } catch (error) {
    console.error('Error saving users:', error);
  }
};

const saveJobs = () => {
  try {
    writeFileSync(jobsFile, JSON.stringify(jobs, null, 2));
  } catch (error) {
    console.error('Error saving jobs:', error);
  }
};

const saveApplications = () => {
  try {
    writeFileSync(applicationsFile, JSON.stringify(applications, null, 2));
  } catch (error) {
    console.error('Error saving applications:', error);
  }
};

const saveOfferLetters = () => {
  try {
    writeFileSync(offerLettersFile, JSON.stringify(offerLetters, null, 2));
  } catch (error) {
    console.error('Error saving offer letters:', error);
  }
};

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'Access token required' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.user = user;
    next();
  });
};

// Routes
app.post('/api/auth/signup', async (req, res) => {
  try {
    const { email, password, role, name } = req.body;

    if (!email || !password || !role || !name) {
      return res.status(400).json({ message: 'All fields are required' });
    }

    const existingUser = users.find(u => u.email === email);
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = {
      id: crypto.randomUUID(),
      email,
      password: hashedPassword,
      role,
      name,
      skills: [],
      resumeUrl: null,
      createdAt: new Date().toISOString()
    };

    users.push(user);
    saveUsers();

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
    res.status(201).json({ token, user: { id: user.id, email, role, name, skills: user.skills, resumeUrl: user.resumeUrl } });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = users.find(u => u.email === email);
    if (!user) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      return res.status(400).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user.id, email: user.email, role: user.role }, JWT_SECRET);
    res.json({ token, user: { id: user.id, email, role: user.role, name: user.name, skills: user.skills, resumeUrl: user.resumeUrl } });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Profile update
app.put('/api/auth/profile', authenticateToken, async (req, res) => {
  try {
    const { skills, resumeUrl } = req.body;
    const user = users.find(u => u.id === req.user.id);
    if (!user) return res.status(404).json({ message: 'User not found' });

    if (skills !== undefined) {
      user.skills = Array.isArray(skills) ? skills : skills.split(',').map(s => s.trim());
    }
    if (resumeUrl !== undefined) {
      user.resumeUrl = resumeUrl; // base64 string
    }

    saveUsers();
    res.json({ 
      message: 'Profile updated', 
      user: { id: user.id, email: user.email, role: user.role, name: user.name, skills: user.skills, resumeUrl: user.resumeUrl } 
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Jobs routes
app.get('/api/jobs', authenticateToken, (req, res) => {
  res.json(jobs);
});

app.post('/api/jobs', authenticateToken, (req, res) => {
  if (req.user.role !== 'recruiter') {
    return res.status(403).json({ message: 'Only recruiters can post jobs' });
  }

  const { title, company, location, salary, description, requirements } = req.body;
  const job = {
    id: crypto.randomUUID(),
    title,
    company,
    location,
    salary,
    description,
    requirements,
    postedBy: req.user.email,
    createdAt: new Date().toISOString()
  };

  jobs.push(job);
  saveJobs();
  res.status(201).json(job);
});

// Applications routes
app.get('/api/applications', authenticateToken, (req, res) => {
  if (req.user.role === 'candidate') {
    const userApplications = applications.filter(app => app.candidateId === req.user.id);
    res.json(userApplications);
  } else {
    res.json([]);
  }
});

// New job-specific endpoint for recruiters
app.get('/api/applications/:jobId', authenticateToken, (req, res) => {
  if (req.user.role !== 'recruiter') {
    return res.status(403).json({ message: 'Only recruiters can access job applications' });
  }
  const jobApplications = applications.filter(app => app.jobId === req.params.jobId);
  res.json(jobApplications);
});

// Users endpoint for recruiters
app.get('/api/users', authenticateToken, (req, res) => {
  if (req.user.role !== 'recruiter') {
    return res.status(403).json({ message: 'Only recruiters can access users' });
  }
  const sanitizedUsers = users.map(({ password, ...user }) => user);
  res.json(sanitizedUsers);
});

app.post('/api/applications', authenticateToken, (req, res) => {
  if (req.user.role !== 'candidate') {
    return res.status(403).json({ message: 'Only candidates can apply' });
  }

  const { jobId } = req.body;
  const existingApplication = applications.find(app => app.candidateId === req.user.id && app.jobId === jobId);
  if (existingApplication) {
    return res.status(400).json({ message: 'Already applied' });
  }

  const application = {
    id: crypto.randomUUID(),
    jobId,
    candidateId: req.user.id,
    candidateEmail: req.user.email,
    status: 'pending',
    appliedAt: new Date().toISOString()
  };

  applications.push(application);
  saveApplications();
  res.status(201).json(application);
});

app.put('/api/applications/:id', authenticateToken, (req, res) => {
  if (req.user.role !== 'recruiter') {
    return res.status(403).json({ message: 'Only recruiters can update applications' });
  }

  const application = applications.find(app => app.id === req.params.id);
  if (!application) {
    return res.status(404).json({ message: 'Application not found' });
  }

  application.status = req.body.status;
  saveApplications();
  res.json(application);
});

// Offer Letters routes
app.post('/api/offer-letters', authenticateToken, (req, res) => {
  if (req.user.role !== 'recruiter') {
    return res.status(403).json({ message: 'Only recruiters can create offer letters' });
  }

  const { applicationId, candidateName, jobTitle, company, salary, startDate, offerDetails } = req.body;

  // Find the application
  const application = applications.find(app => app.id === applicationId);
  if (!application) {
    return res.status(404).json({ message: 'Application not found' });
  }

  // Generate PDF
  const doc = new PDFDocument();
  let buffers = [];
  doc.on('data', buffers.push.bind(buffers));
  doc.on('end', () => {
    const pdfData = Buffer.concat(buffers);
    const base64PDF = pdfData.toString('base64');

    const offerLetter = {
      id: crypto.randomUUID(),
      applicationId,
      candidateId: application.candidateId,
      candidateName,
      jobTitle,
      company,
      salary,
      startDate,
      offerDetails,
      pdfData: base64PDF,
      createdAt: new Date().toISOString(),
      createdBy: req.user.id
    };

    offerLetters.push(offerLetter);
    saveOfferLetters();
    res.status(201).json(offerLetter);
  });

  // Generate PDF content
  doc.fontSize(20).text('OFFER LETTER', { align: 'center' });
  doc.moveDown();
  doc.fontSize(12).text(`Date: ${new Date().toLocaleDateString()}`);
  doc.moveDown();
  doc.text(`Dear ${candidateName},`);
  doc.moveDown();
  doc.text(`We are pleased to offer you the position of ${jobTitle} at ${company}.`);
  doc.moveDown();
  doc.text(`Salary: ${salary}`);
  doc.text(`Start Date: ${startDate}`);
  doc.moveDown();
  doc.text('Additional Details:');
  doc.text(offerDetails);
  doc.moveDown();
  doc.text('Please sign and return this offer letter to accept the position.');
  doc.moveDown();
  doc.text('Sincerely,');
  doc.text(company);
  doc.text('HR Department');

  doc.end();
});

app.get('/api/offer-letters', authenticateToken, (req, res) => {
  if (req.user.role === 'candidate') {
    const userOfferLetters = offerLetters.filter(letter => letter.candidateId === req.user.id);
    res.json(userOfferLetters);
  } else {
    const recruiterOfferLetters = offerLetters.filter(letter => letter.createdBy === req.user.id);
    res.json(recruiterOfferLetters);
  }
});

app.get('/api/offer-letters/:id/download', authenticateToken, (req, res) => {
  const offerLetter = offerLetters.find(letter => letter.id === req.params.id);
  if (!offerLetter) {
    return res.status(404).json({ message: 'Offer letter not found' });
  }

  // Check if user has access
  if (req.user.role === 'candidate' && offerLetter.candidateId !== req.user.id) {
    return res.status(403).json({ message: 'Access denied' });
  }
  if (req.user.role === 'recruiter' && offerLetter.createdBy !== req.user.id) {
    return res.status(403).json({ message: 'Access denied' });
  }

  const pdfBuffer = Buffer.from(offerLetter.pdfData, 'base64');
  res.setHeader('Content-Type', 'application/pdf');
  res.setHeader('Content-Disposition', `attachment; filename="offer_letter_${offerLetter.candidateName}.pdf"`);
  res.send(pdfBuffer);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});