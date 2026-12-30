import { Article } from "./type";

async function loadArticles(): Promise<void> {
  showLoading();

  try {
    const response = await fetch("./data.json");
    
    if (!response.ok) {
      throw new Error("Failed to load data.json");
    }

    const articles: unknown = await response.json();

    if (!isArticleArray(articles)) {
      throw new Error("Invalid articles data shape");
    }
    
    renderArticles(articles);

  } catch (error) {
    console.error("Error loading articles:", error);

    const message =
      error instanceof Error
        ? error.message
        : "Failed to load articles. Please try again later.";

    showError(message);
  }
}

function renderArticles(articles: Article[]): void {
  const container = document.getElementById("articles-container");

  if (!container) {
    console.error("Container not found");
    return;
  }

  container.replaceChildren();

  articles.forEach((article) => {
    const card = document.createElement("div");
    card.className = "card";

    const title = document.createElement("h3");
    title.textContent = article.title;          

    const description = document.createElement("p");
    description.textContent = article.description; 

    const img = document.createElement("img");
    img.src = article.imageUrl;
    img.alt = article.title;                    

    card.append(title, description, img);

    container.appendChild(card);
  });
}

function isArticle(value: unknown): value is Article {
  return (
    typeof value === "object" &&
    value !== null &&
    "title" in value &&
    typeof (value as any).title === "string" &&
    "description" in value &&
    typeof (value as any).description === "string" &&
    "imageUrl" in value &&
    typeof (value as any).imageUrl === "string"
  );
}

function isArticleArray(value: unknown): value is Article[] {
  return Array.isArray(value) && value.every(isArticle);
}

function showError(message: string): void {
  const container = document.getElementById("articles-container");
  if (!container) return;

 container.replaceChildren();

  const errorDiv = document.createElement("div");
  errorDiv.className = "error-message";
  errorDiv.setAttribute("role", "alert");

  const paragraph = document.createElement("p");
  paragraph.textContent = message;   

  errorDiv.appendChild(paragraph);
  container.appendChild(errorDiv);
}

function showLoading(): void {
  const container = document.getElementById("articles-container");
  if (!container) return;

  container.replaceChildren();

  const loading = document.createElement("div");
  loading.className = "loading";
  loading.textContent = "Loading articles…";
  loading.setAttribute("role", "status");

  container.appendChild(loading);
}

loadArticles();