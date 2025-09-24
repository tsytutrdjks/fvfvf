import express from 'express';
import fs from 'fs/promises';
import path from 'path';
import cors from 'cors';
import bodyParser from 'body-parser';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = 3001;

app.use(cors());
app.use(bodyParser.json({ limit: '10mb' }));

const dataDir = path.join(__dirname, 'data');
const teachersFilePath = path.join(dataDir, 'teachers.json');
const publicDir = path.join(__dirname, '../project/project/public');

const ensureDataFiles = async () => {
  try {
    await fs.mkdir(dataDir, { recursive: true });
    await fs.access(teachersFilePath);
  } catch (error) {
    await fs.writeFile(teachersFilePath, JSON.stringify([], null, 2), 'utf8');
  }
};

// API for teachers
app.get('/api/teachers', async (req, res) => {
  try {
    const data = await fs.readFile(teachersFilePath, 'utf8');
    res.send(JSON.parse(data));
  } catch (err) {
    console.error('Error reading teachers file:', err);
    res.status(500).send('Error reading teachers file');
  }
});

app.post('/api/teachers', async (req, res) => {
  const newTeachers = req.body;
  try {
    await fs.writeFile(teachersFilePath, JSON.stringify(newTeachers, null, 2), 'utf8');
    res.send({ message: 'Teachers updated successfully' });
  } catch (err) {
    console.error('Error writing teachers file:', err);
    res.status(500).send('Error writing teachers file');
  }
});

// API for settings
app.post('/api/settings', async (req, res) => {
  const { settings, fileName } = req.body;
  if (!settings || !fileName) {
    return res.status(400).send('Missing settings or fileName');
  }

  const safeFileName = path.basename(fileName);
  const filePath = path.join(publicDir, safeFileName);

  try {
    await fs.writeFile(filePath, JSON.stringify(settings, null, 2), 'utf8');
    res.send({ message: `Settings for ${safeFileName} updated successfully` });
  } catch (err) {
    console.error(`Error writing settings file ${safeFileName}:`, err);
    res.status(500).send(`Error writing settings file`);
  }
});

// API for saving parent-settings.json
app.post('/api/save-parent-settings', async (req, res) => {
  const parentSettings = req.body;
  const filePath = path.join(publicDir, 'parent-settings.json');

  try {
    await fs.writeFile(filePath, JSON.stringify(parentSettings, null, 2), 'utf8');
    res.send({ message: 'Parent settings updated successfully' });
  } catch (err) {
    console.error('Error writing parent-settings.json:', err);
    res.status(500).send('Error writing parent-settings.json');
  }
});

app.listen(port, () => {
  ensureDataFiles();
  console.log(`Server listening at http://localhost:${port}`);
});
