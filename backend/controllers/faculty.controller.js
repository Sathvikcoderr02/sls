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

export const getFacultyById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const faculty = await Faculty.findById(id);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty member not found" });
    }
    
    res.json(faculty);
  } catch (error) {
    console.log("Error in getFacultyById controller", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const addPublication = async (req, res) => {
  try {
    const { id } = req.params;
    const publicationData = req.body;
    
    const faculty = await Faculty.findById(id);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty member not found" });
    }
    
    faculty.publications.push(publicationData);
    await faculty.save();
    
    res.status(201).json(faculty);
  } catch (error) {
    console.log("Error in addPublication controller", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const updatePublication = async (req, res) => {
  try {
    const { id, publicationId } = req.params;
    const updateData = req.body;
    
    const faculty = await Faculty.findById(id);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty member not found" });
    }
    
    const publication = faculty.publications.id(publicationId);
    if (!publication) {
      return res.status(404).json({ message: "Publication not found" });
    }
    
    Object.assign(publication, updateData);
    await faculty.save();
    
    res.json(faculty);
  } catch (error) {
    console.log("Error in updatePublication controller", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const deletePublication = async (req, res) => {
  try {
    const { id, publicationId } = req.params;
    
    const faculty = await Faculty.findById(id);
    if (!faculty) {
      return res.status(404).json({ message: "Faculty member not found" });
    }
    
    faculty.publications.pull(publicationId);
    await faculty.save();
    
    res.json({ message: "Publication deleted successfully" });
  } catch (error) {
    console.log("Error in deletePublication controller", error.message);
    res.status(500).json({ message: error.message });
  }
};

export const getAllPublications = async (req, res) => {
  try {
    const { year, department } = req.query;
    
    let filter = {};
    if (year) {
      filter['publications.year'] = parseInt(year);
    }
    if (department) {
      filter.department = department;
    }
    
    const faculty = await Faculty.find(filter).select('name department publications');
    
    // Flatten all publications with faculty info
    const allPublications = [];
    faculty.forEach(facultyMember => {
      facultyMember.publications.forEach(publication => {
        allPublications.push({
          ...publication.toObject(),
          facultyName: facultyMember.name,
          facultyDepartment: facultyMember.department,
          facultyId: facultyMember._id
        });
      });
    });
    
    // Sort by year (newest first)
    allPublications.sort((a, b) => b.year - a.year);
    
    res.json(allPublications);
  } catch (error) {
    console.log("Error in getAllPublications controller", error.message);
    res.status(500).json({ message: error.message });
  }
};
