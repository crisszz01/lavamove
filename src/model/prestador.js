import { EntitySchema } from "typeorm";

const prestador = new EntitySchema({
    tableName: "prestador",
    name:"prestador",
    columns: {
        id: { primary: true, generated: "increment", type: "int" },
        name: { type: "varchar", length: 90, nullable: false },
        email: { type: "varchar", length: 150, nullable: false, unique: true },
        password: { type: "varchar", length: 20, nullable: false },
        typeUser: { type: "enum", enum: ["admin", "comum"], nullable: false },
        createdAt: { type: "datetime", default: () => "CURRENT_TIMESTAMP" },
        deleteAt: { type: "datetime", nullable: true },
    }
});

export default prestador;