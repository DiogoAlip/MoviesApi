import { Router } from "express";
import { PersonalController } from "../controllers/personal.controller.js";

export const createPersonalRouter = ({ personalModel }) => {
  const personalRouter = Router();

  const personalController = new PersonalController({
    personalModel,
  });

  personalRouter.get("/", personalController.getAllPersonal);
  personalRouter.get("/:id", personalController.getPersonalById);
  personalRouter.post("/", personalController.createPersonal);
  personalRouter.patch("/:id", personalController.updatePersonal);
  personalRouter.delete("/:id", personalController.deletePersonal);

  return personalRouter;
};
