import { ProfessorConsultingModel } from "../models/Profs.model";

class ProfessorConsultingService {
  async createProfessorConsulting(data: any) {
    return await ProfessorConsultingModel.create(data);
  }

  async getAllProfessorConsulting() {
    return await ProfessorConsultingModel.find().sort({ createdAt: -1 });
  }

  async deleteProfessorConsulting(id: string) {
    return await ProfessorConsultingModel.findByIdAndDelete(id);
  }
}

export const professorConsultingService = new ProfessorConsultingService();
