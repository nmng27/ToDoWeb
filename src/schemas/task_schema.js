import * as z from "zod";

const statusEnum = z.enum([
    "DONE",
    "DO",
]);

const categoryEnum = z.enum([
    "ESTUDO",
    "FAMILIA",
    "LAZER",
    "RELIGIAO",
    "TRABALHO"
]);

const taskSchema = z.object({
    id: z.number().int().positive(),
    name: z.string().min(3, "O nome precisa de no mínimo 3 caracteres.").max(150, "O nome precisa no máximo 150 caracteres."),
    date_created: z.coerce().date().min(new Date("2026-12-18")),
    category: categoryEnum,
    status: statusEnum
});

export default taskSchema;