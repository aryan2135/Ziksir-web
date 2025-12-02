import { Request, Response } from "express";
import { consultingService } from "../services/consulting.service";
import { notifyRequestSubmitted } from "../utils/emails/notifyEmailrequests";
import { professorConsultingService } from "../services/Profs.service";

class ConsultingController { 

   // Forward consulting request (sanitized) to professor panel
  async fwdToProfs(req: Request, res: Response): Promise<void> {
    try {
      const { id } = req.params;

      // Find the original consulting request
      const consultingReq = await consultingService.getConsultingRequestById(id);
      if (!consultingReq) {
        res.status(404).json({ message: "Consulting request not found" });
        return;
      }

      // Prepare sanitized data for professors (hide org info)
      const publicData = {
        problemStatement: consultingReq.description || "No description provided",
        // skillsRequired: consultingReq.skillsRequired || [],
        requirementType: consultingReq.category || "Unspecified",
        // domain: consultingReq.domain || "No domain provided",
        originalId: consultingReq._id,
        status: "pending",
      };

      // Store the sanitized version in professorConsulting collection
      const forwarded = await professorConsultingService.createProfessorConsulting(publicData);

      res.status(200).json({
        message: "Consulting request forwarded to professors successfully",
        data: forwarded,
      });
    } catch (error: any) {
      console.error("Error forwarding request to professors:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  async deleteConsultingRequest(req: Request, res: Response): Promise<void> {
    try {
      const deletedRequest = await consultingService.deleteConsultingRequest(req.params.id);
      if (!deletedRequest) {
        res.status(404).json({ message: "Consulting request not found" });
        return;
      }
      res.status(200).json({
        message: "Consulting request deleted successfully",
        data: deletedRequest,
      });
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Get all consulting requests
  async getAllConsultingRequests(req: Request, res: Response): Promise<void> {
    try {
      const requests = await consultingService.getAllConsultingRequests();
      res.status(200).json(requests);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  }

  // Update consulting request
  async updateConsultingRequest(req: Request, res: Response): Promise<void> {
    try {
      const updatedRequest = await consultingService.updateConsultingRequest(req.params.id, req.body);
      if (!updatedRequest) {
        res.status(404).json({ message: "Consulting request not found" });
        return;
      }
      res.status(200).json({
        message: "Consulting request updated successfully",
        data: updatedRequest,
      });
    } catch (error: any) {
      res.status(400).json({ error: error.message });
    }
  }

  // Get user-specific consulting requests
  async getUserConsultingRequests(req: Request, res: Response): Promise<void> {
    try {
      const { email } = req.body;
      const requests = await consultingService.getUserConsultingRequests(email);
      res.status(200).json(requests);
    } catch (error) {
      console.error("Error fetching user requests:", error);
      res.status(500).json({ error: "Internal server error" });
    }
  }

  // Create consulting request AND send email notification
  async addConsulting(req: Request, res: Response) {
    try {
      const userName = req.body.userName || (req as any).user?.userName || "Unknown";
      const userEmail = req.body.email || (req as any).user?.email;
      if (!userEmail) {
        return res.status(400).json({ error: "User email is required to send notification" });
      }

      // Create request in DB
      const created = await consultingService.createConsultingRequest({
        ...req.body,
        name: userName,
        email: userEmail,
      });

      // Send email notification
      await notifyRequestSubmitted({
        type: "consulting",
        user: {
          name: (req as any).user?.fullName || req.body.userName,
          email: (req as any).user?.email || req.body.email,
        },
        payload: {
          organization: created.organization || req.body.organization,
          phone: created.phone || req.body.phone,
          category: created.category || req.body.category,
          description: created.description || req.body.description,
          timeline: created.timeline || req.body.timeline,
          budget: created.budget || req.body.budget,
        },
        id: (created as any)?._id?.toString?.(),
      });

      res.status(201).json(created);
    } catch (err: any) {
      console.error("Error creating consulting request:", err);
      res.status(400).json({ error: err.message });
    }
  }
}

export const consultingController = new ConsultingController();
