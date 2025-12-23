import mongoose from "mongoose";

const roleSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  permissions: {
    create_article: { type: Boolean, default: false },
    edit_article: { type: Boolean, default: false },
    delete_article: { type: Boolean, default: false },
    publish_article: { type: Boolean, default: false },
    view_article: { type: Boolean, default: true }
    // add more permissions as needed
  }
}, { timestamps: true });

export default mongoose.model("Role", roleSchema);
