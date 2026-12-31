function errorHandler(err, req, res, next) {
  console.error(err.stack);

  
  if (err.name === 'JsonWebTokenError') {
    return res.status(401).json({ error: 'Invalid token' });
  }
  if (err.code === 'ER_DUP_ENTRY') {
    return res.status(409).json({ error: 'Resource already exists' });
  }

  
  if (err.message.includes('not found')) {
    return res.status(404).json({ error: err.message });
  }
  if (err.message.includes('Invalid category_id') || err.message.includes('Cannot delete')) {
    return res.status(400).json({ error: err.message });
  }

  
  res.status(500).json({ error: 'Internal Server Error' });
}

export default errorHandler;