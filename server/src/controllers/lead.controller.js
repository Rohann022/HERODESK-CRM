import prisma from "../config/prisma.js";

export const createLead = async (req, res) => {
  try {
    const lead = await prisma.lead.create({
      data: req.body,
    });

    await prisma.activityLog.create({
      data: {
        action: "Lead Created",
        leadId: lead.id,
      },
    });

    return res.status(201).json({
      success: true,
      message: "Lead created successfully",
      data: lead,
    });
  } catch (error) {
    console.error(error);

    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};

export const getAllLeads = async (req, res) => {
  try {
    const leads = await prisma.lead.findMany({
      orderBy: {
        createdAt: "desc",
      },
    });

    res.json({
      success: true,
      count: leads.length,
      data: leads,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const updateLeadStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const lead = await prisma.lead.update({
      where: {
        id,
      },
      data: {
        status,
      },
    });

    await prisma.activityLog.create({
      data: {
        action: `Status changed to ${status}`,
        leadId: lead.id,
      },
    });

    res.json({
      success: true,
      data: lead,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const deleteLead = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.lead.delete({
      where: {
        id,
      },
    });

    res.json({
      success: true,
      message: "Lead deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Server Error",
    });
  }
};

export const dashboardStats = async (req, res) => {
  try {
    const total = await prisma.lead.count();

    const newLeads = await prisma.lead.count({
      where: {
        status: "NEW",
      },
    });

    const qualified = await prisma.lead.count({
      where: {
        status: "QUALIFIED",
      },
    });

    const closed = await prisma.lead.count({
      where: {
        status: "CLOSED",
      },
    });

    res.json({
      total,
      newLeads,
      qualified,
      closed,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
    });
  }
};