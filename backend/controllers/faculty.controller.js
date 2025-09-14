import Faculty from "../models/faculty.model.js";

export const getAllFaculty = async (req, res) => {
  try {
    const faculty = await Faculty.find({}).sort({ createdAt: -1 });
    res.json(faculty);
  } catch (error) {
    console.log("Error in getAllFaculty controller", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const createFaculty = async (req, res) => {
  try {
    const { name, designation, department, email, phone, bio, research, photo, publicId, personalWebpage } = req.body;
    
    const faculty = await Faculty.create({
      name,
      designation,
      department,
      email,
      phone,
      bio,
      research,
      photo,
      publicId,
      personalWebpage
    });
    
    res.status(201).json(faculty);
  } catch (error) {
    console.log("Error in createFaculty controller", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const updateFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;
    
    const faculty = await Faculty.findByIdAndUpdate(id, updateData, { new: true });
    
    if (!faculty) {
      return res.status(404).json({ message: "Faculty member not found" });
    }
    
    res.json(faculty);
  } catch (error) {
    console.log("Error in updateFaculty controller", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const deleteFaculty = async (req, res) => {
  try {
    const { id } = req.params;
    
    const faculty = await Faculty.findById(id);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty member not found" });
    }
    
    await Faculty.findByIdAndDelete(id);
    res.json({ message: "Faculty member deleted successfully" });
  } catch (error) {
    console.log("Error in deleteFaculty controller", error.message);
    res.status(500).json({ message: error.message });
  }
};
