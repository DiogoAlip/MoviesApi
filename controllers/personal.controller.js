import {
  validatePersonal,
  validatePartialPersonal,
} from "../schemas/personal.schema.js";

export class PersonalController {
  constructor({ personalModel }) {
    this.personalModel = personalModel;
  }

  getAllPersonal = async (req, res) => {
    const { name, country, limit, offset } = req.query;
    const persons = await this.personalModel.getAllPersonal({
      name,
      country,
      limit: parseInt(limit) || undefined,
      offset: parseInt(offset) || undefined,
    });

    res.status(200).json({
      success: true,
      message: "Personal retrieved successfully",
      data: persons,
    });
  };

  getPersonalById = async (req, res) => {
    const { id } = req.params;
    const person = await this.personalModel.getPersonalById(id);
    if (!person) {
      return res
        .status(404)
        .json({ success: false, message: "Person not found" });
    }

    res.status(200).json({
      success: true,
      message: "Person retrieved successfully",
      data: person,
    });
  };

  createPersonal = async (req, res) => {
    const { error } = validatePersonal(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const personalExits = await this.personalModel.getAllPersonal({
      name: req.body.name,
    });
    if (personalExits)
      return res
        .status(409)
        .json({ success: false, message: `"${req.body.name}" already exists` });

    const newPerson = await this.personalModel.createPersonal(req.body);
    res.status(201).json({
      success: true,
      message: "Person created successfully",
      data: newPerson,
    });
  };

  updatePersonal = async (req, res) => {
    const { id } = req.params;
    const { error, data } = validatePartialPersonal(req.body);
    if (error) {
      return res.status(400).json({ success: false, message: error.message });
    }

    const updatedPerson = await this.personalModel.updatePersonal(id, data);
    if (!updatedPerson) {
      return res
        .status(404)
        .json({ success: false, message: "Person not found" });
    }

    res.status(200).json({
      success: true,
      message: "Person updated successfully",
      data: updatedPerson,
    });
  };

  deletePersonal = async (req, res) => {
    const { id } = req.params;
    const deletedPerson = await this.personalModel.deletePersonal(id);
    if (!deletedPerson) {
      return res
        .status(404)
        .json({ success: false, message: "Person not found" });
    }

    res.status(200).json({
      success: true,
      message: "Person deleted successfully",
      data: deletedPerson,
    });
  };
}
