import Article from "../models/article.js";

/**
 * CREATE ARTICLE
 * Permissions: create_article
 * Roles: SuperAdmin, Manager, Contributor
 */
export const createArticle = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content)
      return res.status(400).json({ success: false, message: "Title and content required" });

    const image = req.file ? req.file.path : null;

    const article = await Article.create({
      title,
      content,
      image,
      author: req.user._id,
    });

    res.status(201).json({ success: true, article });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * EDIT ARTICLE
 * Permissions: edit_article
 * Contributor: can edit only their own articles
 */
export const editArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ success: false, message: "Article not found" });

    // Restrict contributors to edit only their articles
    if (req.user.role.name === "Contributor") {
      if (article.author.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: "You can edit only your own articles" });
      }
    }

    article.title = req.body.title || article.title;
    article.content = req.body.content || article.content;

    if (req.file) {
      article.image = req.file.path;
    }

    await article.save();

    res.json({ success: true, article });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * DELETE ARTICLE
 * Permissions: delete_article
 * Contributor: can delete only their own articles
 */
export const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);
    if (!article)
      return res.status(404).json({ success: false, message: "Article not found" });

    // Restrict contributors
    if (req.user.role.name === "Contributor") {
      if (article.author.toString() !== req.user._id.toString()) {
        return res.status(403).json({ success: false, message: "You can delete only your own articles" });
      }
    }

    await article.deleteOne();

    res.json({ success: true, message: "Article deleted" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};

/**
 * PUBLISH / UNPUBLISH ARTICLE
 * Permissions: publish_article
 * Only SuperAdmin + Manager can publish
 */
export const publishArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ success: false, message: "Article not found" });

    if (article.status === "published") {
      return res.status(400).json({ success: false, message: "Article is already published" });
    }

    article.status = "published";
    article.publishedAt = new Date();
    await article.save();

    res.json({ success: true, message: "Article published", article });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


export const unpublishArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article)
      return res.status(404).json({ success: false, message: "Article not found" });

    if (article.status === "draft") {
      return res.status(400).json({ success: false, message: "Article is already a draft" });
    }

    article.status = "draft";
    article.publishedAt = null;

    await article.save();

    res.json({ success: true, message: "Article unpublished", article });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};


/**
 * LIST ARTICLES
 * Viewer can see only published
 * Others see all
 */
export const listArticles = async (req, res) => {
  try {
    let filter = {};

    // Viewer sees only published articles
    if (req.user.role.name === "Viewer") {
      filter.status = "published";
    }

    const articles = await Article.find(filter)
      .populate("author", "name email role")
      .sort({ createdAt: -1 });

    res.json({ success: true, articles });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: "Server error" });
  }
};
