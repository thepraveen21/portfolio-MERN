const mongoose = require('mongoose');

const projectSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Please add a project title'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    required: [true, 'Please add a description'],
    maxlength: [500, 'Description cannot be more than 500 characters']
  },
  technologies: {
    type: [String],
    required: [true, 'Please add at least one technology']
  },
  imageUrl: {
    type: String,
    default: 'https://via.placeholder.com/400x300'
  },
  githubUrl: {
    type: String,
    match: [
      /^https?:\/\/(www\.)?github\.com\/.+/,
      'Please use a valid GitHub URL'
    ]
  },
  liveUrl: {
    type: String,
    match: [
      /^https?:\/\/.+/,
      'Please use a valid URL'
    ]
  },
  featured: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Project', projectSchema);