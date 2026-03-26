import { Pool } from "pg"; // Importamos la clase 'Pool' desde la librería 'pg' (node-postgres).

export const pool = new Pool ({ // Creamos una nueva conexión (instancia) y la exportamos.
    user: "postgres.ttnpqaqpcnfsvzmlazta",
    host: "aws-1-us-east-2.pooler.supabase.com",
    database: "postgres",
    password: "DiploDocus2026",
    port: 6543
})