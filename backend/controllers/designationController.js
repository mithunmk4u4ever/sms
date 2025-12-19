import Designation from "../models/Designation.js";

export const createDesignation = async (req, res) => {
  try {
    const designation = await Designation.create(req.body);
    res.status(201).json(designation);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

export const getDesignations = async (req, res) => {
  try {
    const designations = await Designation
      .find()
      .populate("department", "name");
    res.json(designations);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
