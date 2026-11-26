const router = require('express').Router();
const Job = require('../models/Job');

// This classroom/demo version intentionally has no login or signup.
router.get('/', async (_req, res, next) => {
  try {
    const jobs = await Job.find().sort({ appliedDate: -1, createdAt: -1 });
    res.json(jobs);
  } catch (err) { next(err); }
});

router.post('/', async (req, res, next) => {
  try {
    const { company, role, location, jobType, status, appliedDate, link, notes } = req.body;
    if (!company || !role) return res.status(400).json({ message: 'Company and role are required' });
    const job = await Job.create({ company, role, location, jobType, status, appliedDate, link, notes });
    res.status(201).json(job);
  } catch (err) { next(err); }
});

router.put('/:id', async (req, res, next) => {
  try {
    const allowed = ['company', 'role', 'location', 'jobType', 'status', 'appliedDate', 'link', 'notes'];
    const updates = Object.fromEntries(Object.entries(req.body).filter(([key]) => allowed.includes(key)));
    const job = await Job.findByIdAndUpdate(req.params.id, updates, { new: true, runValidators: true });
    if (!job) return res.status(404).json({ message: 'Application not found' });
    res.json(job);
  } catch (err) { next(err); }
});

router.delete('/:id', async (req, res, next) => {
  try {
    const job = await Job.findByIdAndDelete(req.params.id);
    if (!job) return res.status(404).json({ message: 'Application not found' });
    res.json({ message: 'Application deleted' });
  } catch (err) { next(err); }
});

module.exports = router;
