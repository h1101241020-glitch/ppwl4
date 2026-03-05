import { Elysia, t } from "elysia";
import { openapi } from "@elysiajs/openapi";

const app = new Elysia()
  .use(openapi())
  .post("/request", ({ body }) => {
    return {
      message: "Success",
      data: body
    };
  }, {
    body: t.Object({
      name: t.String({ minLength: 3 }),
      email: t.String({ format: "email" }),
      age: t.Number({ minimum: 18 })
    })
  })
  // --- KODE PRAKTIKUM 2 DIMULAI DI SINI ---

  // 1. Endpoint dengan validasi PARAMS (Path)
  .get("/user/:id", ({ params }) => {
    return {
      message: "User ditemukan",
      userId: params.id
    };
  }, {
    params: t.Object({
      // t.Numeric otomatis mengubah string di URL menjadi angka
      id: t.Numeric() 
    })
  })

  // 2. Endpoint dengan validasi QUERY
  .get("/search", ({ query }) => {
    return {
      message: "Hasil pencarian",
      keyword: query.keyword,
      page: query.page
    };
  }, {
    query: t.Object({
      keyword: t.String({ minLength: 3 }), // Keyword minimal 3 huruf
      page: t.Optional(t.Numeric())        // Page opsional (boleh tidak diisi), tapi kalau diisi wajib angka
    })
  })

  // --- KODE PRAKTIKUM 2 SELESAI DI SINI ---
  .listen(3000);

console.log(`Elysia is running at ${app.server?.hostname}:${app.server?.port}`);