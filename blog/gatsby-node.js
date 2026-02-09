/**
 * Implement Gatsby's Node APIs in this file.
 *
 * See: https://www.gatsbyjs.com/docs/reference/config-files/gatsby-node/
 */
const path = require('path');

/**
 * @type {import('gatsby').GatsbyNode['createPages']}
 */
exports.createPages = async ({ graphql, actions }) => {
  const { createPage } = actions;
  return new Promise((resolve, reject) => {
    graphql(`
      {
        allContentfulBlogPost {
          nodes {
            slug
          }
        }
      }
    `).then(result => {
      if (result.errors) {
        reject(result.errors)
      }

      result.data.allContentfulBlogPost.nodes.forEach(node => {
        createPage({
          path: `/blog/${node.slug}`,
          component: require.resolve("./src/templates/blog-post.js"),
          context: {
            slug: node.slug,
          },
        })
      })
      resolve()
    })
  })
}
