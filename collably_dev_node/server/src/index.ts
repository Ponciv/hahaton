import express, { type Request, type Response } from 'express';
import path from 'path';
import fs from 'fs';
import mysql from 'mysql2/promise';

const app = express();
const PORT = 3000;

// MUST be before any routes
app.use(express.json());

interface ApplyRequestBody {
  projectId?: string;
  userId?: string;
}

interface CreateProjectRequestBody {
  projectId?: string;
  userId?: string;
  name?: string;
  description?: string;
  iconTypeIndex?: number;
  stateIndex?: number;
}

app.post('/api/apply', (req: Request<{}, {}, ApplyRequestBody>, res: Response) => {
  const { projectId, userId } = req.body ?? {};

  if (typeof projectId !== 'string' || !projectId.trim()) {
    res.status(400).json({ success: false, message: 'projectId is required' });
    return;
  }
  if (typeof userId !== 'string' || !userId.trim()) {
    res.status(400).json({ success: false, message: 'userId is required' });
    return;
  }

  console.log('Received application:', projectId, userId);
  res.json({ success: true, message: 'Application received!' });
});

interface ProjectRow {
  id: number | string;
  user_id: number | string;
  title: string;
  description: string;
  icon: 'laptop' | 'chart' | 'phone' | 'box' | 'star';
  status: 'active' | 'archive';
  responses?: number;
  created_at?: Date | string;
  updated_at?: Date | string;
}

const ICONS = ['laptop', 'chart', 'phone', 'box', 'star'] as const;
const STATE_NAMES = ['active', 'archive'] as const;
const fallbackDbPath = path.join(process.cwd(), 'server-data.json');

const pool = mysql.createPool({
  host: process.env.MYSQL_HOST || 'localhost',
  port: Number(process.env.MYSQL_PORT || 3306),
  user: process.env.MYSQL_USER || 'root',
  password: process.env.MYSQL_PASSWORD || '',
  database: process.env.MYSQL_DATABASE || 'collably',
  waitForConnections: true,
  connectionLimit: 10,
});

let mysqlAvailable = true;

const readFallback = (): ProjectRow[] => {
  try {
    return JSON.parse(fs.readFileSync(fallbackDbPath, 'utf8')) as ProjectRow[];
  } catch {
    return [];
  }
};

const writeFallback = (projects: ProjectRow[]): void => {
  fs.writeFileSync(fallbackDbPath, JSON.stringify(projects, null, 2));
};

const resolveUserId = async (userId: string): Promise<number> => {
  const numericId = Number(userId);
  if (Number.isInteger(numericId) && numericId > 0) return numericId;

  const [rows] = await pool.query<mysql.RowDataPacket[]>('SELECT id FROM users LIMIT 1');
  if (rows.length > 0) return Number(rows[0].id);

  const [result] = await pool.query<mysql.ResultSetHeader>(
    'INSERT INTO users (email, password_hash, name, handle) VALUES (?, ?, ?, ?)'
      .concat(' ON DUPLICATE KEY UPDATE id=LAST_INSERT_ID(id)'),
    [`demo-${Date.now()}@collably.local`, 'demo', 'Demo User', `@demo${Date.now().toString().slice(-8)}`],
  );
  return result.insertId;
};

const handleProjectRequest = async (
  req: Request<{}, {}, CreateProjectRequestBody>,
  res: Response,
  action: 'creation' | 'update',
): Promise<void> => {
  const { projectId, userId, name, description, iconTypeIndex, stateIndex } = req.body ?? {};
  console.log(`[API] Project ${action} packet received:`, req.body);

  if (
    typeof userId !== 'string' || !userId.trim() ||
    typeof name !== 'string' || !name.trim() ||
    typeof description !== 'string' || !description.trim() ||
    !Number.isInteger(iconTypeIndex) || iconTypeIndex! < 0 || iconTypeIndex! > 4 ||
    !Number.isInteger(stateIndex) || stateIndex! < 0 || stateIndex! > 1
  ) {
    console.log('Rejected invalid project packet:', { userId, name, description, iconTypeIndex, stateIndex });
    res.status(400).json({ success: false, message: 'Invalid project data' });
    return;
  }

  try {
    if (!mysqlAvailable) throw new Error('MySQL unavailable');

    const icon = ICONS[iconTypeIndex!];
    const status = STATE_NAMES[stateIndex!];
    const dbUserId = await resolveUserId(userId);
    if (action === 'creation') {
      const [result] = await pool.query<mysql.ResultSetHeader>(
        'INSERT INTO projects (user_id, title, description, icon, status) VALUES (?, ?, ?, ?, ?)',
        [dbUserId, name, description, icon, status],
      );
      console.log(`Received project ${action}:`, { userId, projectId: result.insertId, name, description, iconTypeIndex, stateIndex });
      res.status(201).json({ success: true, message: 'Project received!', projectId: String(result.insertId) });
      return;
    }

    if (!projectId) {
      res.status(400).json({ success: false, message: 'projectId is required for update' });
      return;
    }
    await pool.query(
      'UPDATE projects SET title = ?, description = ?, icon = ?, status = ? WHERE id = ? AND user_id = ?',
      [name, description, icon, status, Number(projectId), dbUserId],
    );
    console.log(`Received project ${action}:`, { userId, projectId, name, description, iconTypeIndex, stateIndex });
    res.json({ success: true, message: 'Project update received!', projectId });
  } catch (error) {
    console.error(`[API] MySQL project ${action} failed; using file storage:`, error);
    mysqlAvailable = false;
    const icon = ICONS[iconTypeIndex!];
    const status = STATE_NAMES[stateIndex!];
    const projects = readFallback();
    if (action === 'creation') {
      const project: ProjectRow = {
        id: `p_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
        user_id: userId,
        title: name,
        description,
        icon,
        status,
        responses: 0,
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      writeFallback([project, ...projects]);
      res.status(201).json({ success: true, message: 'Project received (fallback)!', projectId: String(project.id) });
      return;
    }

    const index = projects.findIndex((project) => String(project.id) === projectId);
    if (index === -1) {
      res.status(404).json({ success: false, message: 'Project not found' });
      return;
    }
    projects[index] = { ...projects[index], title: name, description, icon, status, updated_at: new Date().toISOString() };
    writeFallback(projects);
    res.json({ success: true, message: 'Project update received (fallback)!', projectId });
  }
};

app.get('/api/projects', async (req: Request, res: Response) => {
  const userId = String(req.query.userId || '');
  try {
    if (!mysqlAvailable) throw new Error('MySQL unavailable');
    let rows: ProjectRow[];
    if (userId) {
      const dbUserId = await resolveUserId(userId);
      [rows] = await pool.query<(ProjectRow & mysql.RowDataPacket)[]>('SELECT * FROM project_list WHERE user_id = ? ORDER BY created_at DESC', [dbUserId]);
    } else {
      [rows] = await pool.query<(ProjectRow & mysql.RowDataPacket)[]>('SELECT * FROM project_list WHERE status = ? ORDER BY created_at DESC', ['active']);
    }
    res.json({ success: true, projects: rows });
  } catch {
    mysqlAvailable = false;
    const projects = readFallback();
    const filtered = userId
      ? projects.filter((project) => String(project.user_id) === userId)
      : projects.filter((project) => project.status === 'active');
    res.json({ success: true, projects: filtered });
  }
});

app.post('/api/projects', (req: Request<{}, {}, CreateProjectRequestBody>, res: Response) => {
  void handleProjectRequest(req, res, 'creation');
});

app.put('/api/projects', (req: Request<{}, {}, CreateProjectRequestBody>, res: Response) => {
  void handleProjectRequest(req, res, 'update');
});

app.use(express.static(path.join(process.cwd(), '../client/dist')));

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
