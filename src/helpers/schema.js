const zod = require("zod");

const postSchema = zod.object({
  title: zod.string(),
  author_name: zod.string(),
  content: zod.string(),
  published: zod.boolean(),
});

module.exports = {
  postSchema,
};
