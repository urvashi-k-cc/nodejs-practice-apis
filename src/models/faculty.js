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
      nullable: false,
    },
    subject: {
      type: "varchar",
      nullable: false,
    },
    experience: {
      type: "varchar",
      nullable: true,
    },
    role: {
      type: "varchar",
      default: "faculty",
      nullable: false,
    },
    email: {
      type: "varchar",
      nullable: false,
      unique: true,
    },
    allotPassword: {
      type: "varchar",
      nullable: false,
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
