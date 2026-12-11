"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const app = (0, express_1.default)();
const PORT = 3000;
// MUST be before any routes
app.use(express_1.default.json());
app.post('/api/apply', (req, res) => {
    const { projectId } = req.body ?? {};
    if (typeof projectId !== 'string' || !projectId.trim()) {
        res.status(400).json({ success: false, message: 'projectId is required' });
        return;
    }
    console.log('Received application for project:', projectId);
    res.json({ success: true, message: 'Application received!' });
});
app.use(express_1.default.static(path_1.default.join(process.cwd(), '../client/dist')));
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
