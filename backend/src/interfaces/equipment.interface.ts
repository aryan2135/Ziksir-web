export interface Equipment extends Document {
    name: string;
    type: string;
    category: string;  // ← NEW LINE - This defines category field
    equipmentLocation: string;
    status: 'available' | 'unavailable' | 'maintenance';
    lastMaintenance?: Date;
    createdAt?: Date;
    updatedAt?: Date;
    descriptionFields: Array<{
        key: string;
        value: any;
    }>;
    quantity: number;
    available: number;
}