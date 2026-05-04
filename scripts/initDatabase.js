const { initDatabase, pool } = require("../src/database/database");

async function main() {
  await initDatabase();
  const [tables] = await pool.query("SHOW TABLES");

  console.log("Database is ready.");
  console.log(tables);

  await pool.end();
}

main().catch(async (error) => {
  console.error("Failed to initialize database:", error.message);
  await pool.end();
  process.exit(1);
});
