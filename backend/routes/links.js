const express = require('express');
const Link = require('../models/Link');
const auth = require('../middleware/auth');
const router = express.Router();

// @route   GET /api/links
// @desc    Get all links for the authenticated user with filtering
// @access  Private
router.get('/', auth, async (req, res) => {
  try {
    const { tag, search, page = 1, limit = 10 } = req.query;
    const userId = req.user._id;

    // Build query
    let query = { userId };

    // Add tag filter
    if (tag) {
      query.tags = { $in: [tag.toLowerCase()] };
    }

    // Add search filter
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { url: { $regex: search, $options: 'i' } }
      ];
    }

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Get links with pagination
    const links = await Link.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    // Get total count for pagination
    const totalLinks = await Link.countDocuments(query);
    const totalPages = Math.ceil(totalLinks / parseInt(limit));

    // Get all unique tags for the user
    const allUserLinks = await Link.find({ userId });
    const allTags = [...new Set(allUserLinks.flatMap(link => link.tags))].sort();

    res.json({
      links: links.map(link => ({
        id: link._id,
        url: link.url,
        title: link.title,
        description: link.description,
        tags: link.tags,
        createdAt: link.createdAt
      })),
      pagination: {
        currentPage: parseInt(page),
        totalPages,
        totalLinks,
        hasNext: parseInt(page) < totalPages,
        hasPrev: parseInt(page) > 1
      },
      availableTags: allTags
    });
  } catch (error) {
    console.error('Get links error:', error);
    res.status(500).json({ message: 'Server error while fetching links' });
  }
});

// @route   POST /api/links
// @desc    Create a new link
// @access  Private
router.post('/', auth, async (req, res) => {
  try {
    const { url, title, description, tags } = req.body;
    const userId = req.user._id;

    // Validate required fields
    if (!url || !title) {
      return res.status(400).json({ message: 'URL and title are required' });
    }

    // Process tags (remove duplicates and convert to lowercase)
    const processedTags = tags 
      ? [...new Set(tags.map(tag => tag.trim().toLowerCase()).filter(tag => tag))]
      : [];

    const link = new Link({
      userId,
      url: url.trim(),
      title: title.trim(),
      description: description?.trim() || '',
      tags: processedTags
    });

    await link.save();

    res.status(201).json({
      message: 'Link created successfully',
      link: {
        id: link._id,
        url: link.url,
        title: link.title,
        description: link.description,
        tags: link.tags,
        createdAt: link.createdAt
      }
    });
  } catch (error) {
    console.error('Create link error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    
    res.status(500).json({ message: 'Server error while creating link' });
  }
});

// @route   PATCH /api/links/:id
// @desc    Update a link
// @access  Private
router.patch('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const { url, title, description, tags } = req.body;
    const userId = req.user._id;

    // Find the link and check ownership
    const link = await Link.findOne({ _id: id, userId });
    if (!link) {
      return res.status(404).json({ message: 'Link not found' });
    }

    // Update fields if provided
    if (url !== undefined) link.url = url.trim();
    if (title !== undefined) link.title = title.trim();
    if (description !== undefined) link.description = description.trim();
    if (tags !== undefined) {
      // Process tags (remove duplicates and convert to lowercase)
      link.tags = [...new Set(tags.map(tag => tag.trim().toLowerCase()).filter(tag => tag))];
    }

    await link.save();

    res.json({
      message: 'Link updated successfully',
      link: {
        id: link._id,
        url: link.url,
        title: link.title,
        description: link.description,
        tags: link.tags,
        createdAt: link.createdAt
      }
    });
  } catch (error) {
    console.error('Update link error:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ message: messages.join(', ') });
    }
    
    res.status(500).json({ message: 'Server error while updating link' });
  }
});

// @route   DELETE /api/links/:id
// @desc    Delete a link
// @access  Private
router.delete('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    // Find and delete the link
    const link = await Link.findOneAndDelete({ _id: id, userId });
    if (!link) {
      return res.status(404).json({ message: 'Link not found' });
    }

    res.json({ message: 'Link deleted successfully' });
  } catch (error) {
    console.error('Delete link error:', error);
    res.status(500).json({ message: 'Server error while deleting link' });
  }
});

// @route   GET /api/links/:id
// @desc    Get a single link
// @access  Private
router.get('/:id', auth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const link = await Link.findOne({ _id: id, userId });
    if (!link) {
      return res.status(404).json({ message: 'Link not found' });
    }

    res.json({
      link: {
        id: link._id,
        url: link.url,
        title: link.title,
        description: link.description,
        tags: link.tags,
        createdAt: link.createdAt
      }
    });
  } catch (error) {
    console.error('Get link error:', error);
    res.status(500).json({ message: 'Server error while fetching link' });
  }
});

module.exports = router;