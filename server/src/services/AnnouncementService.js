import { Announcement, Course } from "../models/index.js";

const getById = async (id) => {
  return await Announcement.findById(id)
    .populate("author", "fullname email")
    .populate("course", "title code");
};

const getAllAnnouncements = async (filter = {}, projection = "", options = {}) => {
  return await Announcement.find(filter, projection, options)
    .populate("author", "fullname email")
    .populate("course", "title code");
};

const getAnnouncementsByCourse = async (courseId) => {
  return await Announcement.find({ 
    course: courseId,
    published: true,
    $or: [
      { expiresAt: null },
      { expiresAt: { $gt: new Date() } }
    ]
  })
    .populate("author", "fullname email")
    .populate("course", "title code")
    .sort({ priority: -1, createdAt: -1 }); // Sort by priority (high to low) and then date (newest first)
};

const createAnnouncement = async (announcementData) => {
  const announcement = await Announcement.create(announcementData);
  
  // Add reference to the course
  if (announcement.course) {
    await Course.findByIdAndUpdate(
      announcement.course,
      { $addToSet: { announcements: announcement._id } },
      { new: true }
    );
  }
  
  return announcement;
};

const updateAnnouncement = async (id, updates) => {
  return await Announcement.findByIdAndUpdate(id, updates, { new: true });
};

const deleteAnnouncement = async (id) => {
  const announcement = await Announcement.findById(id);
  if (!announcement) return null;
  
  // Remove reference from the course
  if (announcement.course) {
    await Course.findByIdAndUpdate(
      announcement.course,
      { $pull: { announcements: announcement._id } }
    );
  }
  
  return await Announcement.findByIdAndDelete(id);
};

const markAnnouncementAsRead = async (announcementId, userId) => {
  const announcement = await Announcement.findById(announcementId);
  if (!announcement) return null;
  
  // Check if user has already read the announcement
  const alreadyRead = announcement.readBy.some(
    readEntry => readEntry.user.toString() === userId
  );
  
  if (!alreadyRead) {
    announcement.readBy.push({
      user: userId,
      readAt: new Date()
    });
    
    await announcement.save();
  }
  
  return announcement;
};

export default {
  getById,
  getAllAnnouncements,
  getAnnouncementsByCourse,
  createAnnouncement,
  updateAnnouncement,
  deleteAnnouncement,
  markAnnouncementAsRead
};
