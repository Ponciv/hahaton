import express, { type Request, type Response } from 'express';
import path from 'path';

const app = express();
const PORT = 3000;

// MUST be before any routes
app.use(express.json());

interface ApplyRequestBody {
  projectId?: string;
}

interface CreateProjectRequestBody {
  name?: string;
  description?: string;
  iconTypeIndex?: number;
  stateIndex?: number;
}

app.post('/api/apply', (req: Request<{}, {}, ApplyRequestBody>, res: Response) => {
  const { projectId } = req.body ?? {};

  if (typeof projectId !== 'string' || !projectId.trim()) {
    res.status(400).json({ success: false, message: 'projectId is required' });
    return;
  }

  console.log('Received application for project:', projectId);
  res.json({ success: true, message: 'Application received!' });
});

const handleProjectRequest = (
  req: Request<{}, {}, CreateProjectRequestBody>,
  res: Response,
  action: 'creation' | 'update',
): void => {
  const { name, description, iconTypeIndex, stateIndex } = req.body ?? {};

  if (
    typeof name !== 'string' || !name.trim() ||
    typeof description !== 'string' || !description.trim() ||
    !Number.isInteger(iconTypeIndex) || iconTypeIndex! < 0 || iconTypeIndex! > 4 ||
    !Number.isInteger(stateIndex) || stateIndex! < 0 || stateIndex! > 1
  ) {
    res.status(400).json({ success: false, message: 'Invalid project data' });
    return;
  }

  console.log(`Received project ${action}:`, { name, description, iconTypeIndex, stateIndex });
  res.status(action === 'creation' ? 201 : 200).json({
    success: true,
    message: action === 'creation' ? 'Project received!' : 'Project update received!',
  });
};

app.post('/api/projects', (req: Request<{}, {}, CreateProjectRequestBody>, res: Response) => {
  handleProjectRequest(req, res, 'creation');
});

app.put('/api/projects', (req: Request<{}, {}, CreateProjectRequestBody>, res: Response) => {
  handleProjectRequest(req, res, 'update');
});

app.use(express.static(path.join(process.cwd(), '../client/dist')));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
