const { neon } = require('@netlify/neon');

exports.handler = async (event) => {
  // This is the "Secret Agent" using your hidden key
  const sql = neon(process.env.NETLIFY_DATABASE_URL);
  const data = JSON.parse(event.body);

  try {
    // This saves your data to the database
    await sql`INSERT INTO deals (content) VALUES (${JSON.stringify(data)})`;
    return { statusCode: 200, body: "Saved!" };
  } catch (err) {
    return { statusCode: 500, body: err.toString() };
  }
};
