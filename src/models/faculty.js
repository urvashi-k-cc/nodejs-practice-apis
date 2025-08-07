// ✅ Correct for ESM
import { EntitySchema } from "typeorm";

export const Faculty = new EntitySchema({
  name: "Faculty",
  tableName: "faculty",
  columns: {
    id: {
      primary: true,
      type: "int",
      generated: true,
    },
    name: {
      type: "varchar",
    },
    subject: {
      type: "varchar",
    },
    experience: {
      type: "varchar",
      nullable: true,
    },
    createdAt: {
      type: "timestamp",
      createDate: true,
    },
    updatedAt: {
      type: "timestamp",
      updateDate: true,
    },
  },
});
