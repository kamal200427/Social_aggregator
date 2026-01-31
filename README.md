# Social Media Aggregator

A **real-time social media aggregator** that fetches posts from **YouTube, Twitter, Facebook, LinkedIn, and Instagram** and displays them in a single dashboard.  
The system uses connectors for each platform, stores posts in a database, and serves them via a FastAPI backend.

---

## Features

- Fetches latest posts from multiple platforms
- Supports both API-based and RSS feed connectors
- Normalized post structure for uniform display
- Scheduler to fetch new posts automatically
- Backend API to serve posts to a frontend dashboard
- Duplicate checking to avoid repeated posts
- Supports images, videos, and post metadata

---

## Technologies Used

- **Python 3.12+**
- **FastAPI** — backend API
- **Uvicorn** — server
- **SQLAlchemy** — ORM and database management
- **SQLite** — database (can switch to PostgreSQL/MySQL)
- **APScheduler** — scheduled jobs
- **Feedparser** — YouTube RSS feeds
- **Tweepy / snscrape** — Twitter API or scraping
- **Requests** — API calls (Facebook, LinkedIn, Instagram)
- **BeautifulSoup4 / lxml** — optional web scraping

---


