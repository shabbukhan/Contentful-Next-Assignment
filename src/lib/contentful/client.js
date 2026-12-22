
const SPACE_ID = process.env.CONTENTFUL_SPACE_ID;
const ACCESS_TOKEN = process.env.CONTENTFUL_ACCESS_TOKEN;
const ENVIRONMENT =
  process.env.CONTENTFUL_ENVIRONMENT || "master";

const CONTENTFUL_GRAPHQL_ENDPOINT =
  `https://graphql.contentful.com/content/v1/spaces/${SPACE_ID}/environments/${ENVIRONMENT}`;

export async function contentfulFetch(query, variables = {}) {
  if (!SPACE_ID || !ACCESS_TOKEN) {
    throw new Error("Contentful environment variables are missing.");
  }

  const response = await fetch(CONTENTFUL_GRAPHQL_ENDPOINT, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${ACCESS_TOKEN}`,
    },

    body: JSON.stringify({
      query,
      variables,
    }),

    next: {
      revalidate: 60,
      tags: ["contentful"],
    },
  });

  if (!response.ok) {
    throw new Error(
      `Contentful API error: ${response.status} ${response.statusText}`
    );
  }

  const result = await response.json();

  if (result.errors) {
    throw new Error(
      result.errors.map((error) => error.message).join(", ")
    );
  }

  return result.data;
}
