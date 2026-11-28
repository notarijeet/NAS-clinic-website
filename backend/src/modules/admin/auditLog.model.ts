import mongoose, { Schema, type Document, type Types } from "mongoose";

export interface IAuditLog extends Document {
  adminId: Types.ObjectId;
  action: string;
  resource: string;
  resourceId?: string;
  details?: Record<string, unknown>;
  timestamp: Date;
}

const auditLogSchema = new Schema<IAuditLog>(
  {
    adminId: {
      type: Schema.Types.ObjectId,
      ref: "Admin",
      required: true,
      index: true,
    },
    action: { type: String, required: true, trim: true },
    resource: { type: String, required: true, trim: true, index: true },
    resourceId: { type: String, trim: true },
    details: { type: Schema.Types.Mixed },
    timestamp: { type: Date, default: Date.now, index: true },
  },
  { versionKey: false }
);

export const AuditLogModel = mongoose.model<IAuditLog>(
  "AuditLog",
  auditLogSchema
);
