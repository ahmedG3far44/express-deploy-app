import express from "express";

const app = express();

const PORT = 5000;

app.use(express.json());

const PLACEHOLDER_URL = "https://jsonplaceholder.org";

app.get("/", (req, res) => {
  res.send("<h1>Deploy Express App with Webhooks By Ahmed G3far</h1>");
});

app.get("/comments", async (req, res) => {
  try {
    const response = await fetch(`${PLACEHOLDER_URL}/comments`);

    const query = req.query;

    const { page, results_per_page } = query;

    if (!response.ok) {
      throw new Error("Failed to fetch comments data");
    }

    const comments = await response.json();

    const total_results = comments.length;
    // let page = 1;
    // let results_per_page = 10;

    const filtered = comments.slice(page, results_per_page);

    res.status(200).json({
      data: { comments: filtered, total_results, page, results_per_page },
      success: true,
      message: "photos data fetched successfully done!",
    });
  } catch (error) {
    res.status(500).json({
      data: null,
      success: false,
      message: `Failed to get data something went wrong!!`,
    });
  }
});

app.get("/posts", async (req, res) => {
  try {
    const response = await fetch(`${PLACEHOLDER_URL}/posts`);
    if (!response.ok) {
      throw new Error("Failed to fetch todos data");
    }

    const posts = await response.json();

    res.status(200).json({
      data: posts,
      success: true,
      message: "photos data fetched successfully done!",
    });
  } catch (error) {
    res.status(400).json({
      data: null,
      success: false,
      message: `Failed to get data something went wrong!!`,
    });
  }
});
app.get("/users", async (req, res) => {
  try {
    const response = await fetch(`${PLACEHOLDER_URL}/users`);

    if (!response.ok) {
      throw new Error("Failed to fetch users data");
    }

    const users = await response.json();

    res.status(200).json({
      data: users,
      success: true,
      message: "photos data fetched successfully done!",
    });
  } catch (error) {
    res.status(400).json({
      data: null,
      success: false,
      message: `Failed to get data something went wrong!!`,
    });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running or port ${PORT}`);
});
