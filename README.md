# 🛡️ RuleGuard 

**RuleGuard** is a gamified onboarding bot for Reddit communities, built for the **Reddit Mod Tools and Migrated Apps Hackathon**. 

It automates the tedious task of enforcing community rules by intercepting unverified posts and requiring the author to pass a fun, thematic "Rule Quiz" before their post is approved.

## 🚀 The Problem
Moderators spend countless hours removing spam and warning users who haven't read the subreddit rules. Traditional automoderator configs can block bad words, but they can't ensure that a new user actually *understands* the community guidelines.

## 💡 The Solution
RuleGuard acts as a friendly gatekeeper. 
1. **Intercept:** When a new user posts, the post is held for review, and the RuleGuard bot automatically leaves a welcome comment instructing the user to verify themselves.
2. **Gamify:** The user clicks the "Take Rule Quiz" menu option on their post to take a short, customizable quiz (e.g., swearing they aren't a bot, confirming they've read the rules).
3. **Automate:** Once they pass, RuleGuard automatically approves their post!
4. **Remember:** RuleGuard saves the user's "Verified" status in a secure Redis database. The next time they post, they are auto-approved instantly—no quiz required!

## 🛠️ How it was Built
Built entirely on the new **Devvit** platform using:
* `onPostCreate` / `onPostSubmit` triggers to detect new content in real-time.
* **Devvit Menus & Forms** to create a native, seamless UI experience directly inside the Reddit app/website.
* **Devvit Redis** to persist "Verified User" states to reduce friction for returning contributors.
* The **Reddit API** (`reddit.approve`, `reddit.submitComment`) to automate moderation actions without human intervention.

## 🏃‍♂️ How to Run Locally
1. Clone the repository.
2. Run `npm install`.
3. Run `npm run dev` to start the playtest server.
4. Install the app in your private test subreddit.

## 🏆 Hackathon Submission Details
**Track:** Moderation Tools
**Tech Stack:** TypeScript, Devvit CLI, Redis, Reddit API
