module.exports = async (req, res) => {
  const { category = "general", max = 10, page = 1 } = req.query;
  const url = `https://gnews.io/api/v4/top-headlines?category=${encodeURIComponent(
    category
  )}&lang=en&country=us&max=${encodeURIComponent(max)}&page=${encodeURIComponent(
    page
  )}&apikey=${process.env.GNEWS_API_KEY}`;

  try {
    const r = await fetch(url);
    const data = await r.json();
    res.status(r.status).json(data);
  } catch (e) {
    res.status(500).json({ error: "Failed to fetch news" });
  }
};
