import { AnnouncementService } from "../services/index.js";

/**
 * Get all announcements with optional filters
 */
export const getAllAnnouncements = async (req, res) => {
  try {
    const filter = {};
    
    // Apply filters if provided
    if (req.query.course) filter.course = req.query.course;
    if (req.query.published !== undefined) filter.published = req.query.published === 'true';
    
    // Apply date filters
    if (req.query.active === 'true') {
      filter.$or = [
        { expiresAt: null },
        { expiresAt: { $gt: new Date() } }
      ];
    }
    
    const announcements = await AnnouncementService.getAllAnnouncements(filter);
    res.status(200).json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get announcements for a specific course
 */
export const getAnnouncementsByCourse = async (req, res) => {
  try {
    const { courseId } = req.params;
    const announcements = await AnnouncementService.getAnnouncementsByCourse(courseId);
    res.status(200).json(announcements);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Get a specific announcement by ID
 */
export const getAnnouncementById = async (req, res) => {
  try {
    const { id } = req.params;
    const announcement = await AnnouncementService.getById(id);
    
    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }
    
    res.status(200).json(announcement);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Create a new announcement
 */
export const createAnnouncement = async (req, res) => {
  try {
    // Set the author to the current user if not specified
    if (!req.body.author) {
      req.body.author = req.user.id;
    }
    
    const announcement = await AnnouncementService.createAnnouncement(req.body);
    res.status(201).json(announcement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Update an existing announcement
 */
export const updateAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;
    
    const announcement = await AnnouncementService.updateAnnouncement(id, updates);
    
    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }
    
    res.status(200).json(announcement);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

/**
 * Delete an announcement
 */
export const deleteAnnouncement = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await AnnouncementService.deleteAnnouncement(id);
    
    if (!result) {
      return res.status(404).json({ message: "Announcement not found" });
    }
    
    res.status(200).json({ message: "Announcement deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * Mark an announcement as read by the current user
 */
export const markAsRead = async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;
    
    const announcement = await AnnouncementService.markAnnouncementAsRead(id, userId);
    
    if (!announcement) {
      return res.status(404).json({ message: "Announcement not found" });
    }
    
    res.status(200).json({ message: "Announcement marked as read" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
