// Middleware to validate task input before creating or updating

const VALID_PRIORITIES = ['low', 'medium', 'high'];

function validateTask(req, res, next) {
  const { title, description, priority } = req.body;

  if (!title || typeof title !== 'string' || title.trim().length === 0) {
    return res.status(400).json({ error: 'Title is required and cannot be empty' });
  }

  if (title.trim().length > 100) {
    return res.status(400).json({ error: 'Title must be 100 characters or less' });
  }

  // Description is optional, but if provided it must be a string
  if (description !== undefined && typeof description !== 'string') {
    return res.status(400).json({ error: 'Description must be a string' });
  }

  // Priority must be one of the allowed values
  if (priority && !VALID_PRIORITIES.includes(priority)) {
    return res.status(400).json({
      error: 'Priority must be one of: low, medium, high'
    });
  }

  req.body.title = title.trim();
  if (description) {
    req.body.description = description.trim();
  }

  next();
}

module.exports = validateTask;
