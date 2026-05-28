# Sarvam AI - Next.js AI Chatbot

A professional, high-performance AI chatbot inspired by the concept of universal knowledge, built with Next.js 15, Genkit, and Gemini 2.5 Flash.

## Features
- **Near-Instant Responses**: Powered by Gemini 2.5 Flash.
- **Universal Intelligence**: Designed for high-performance logic, coding, and writing tasks.
- **Robustness**: Built-in exponential backoff for handling API demand spikes.
- **Modern UI**: Clean, dark-mode interface with Tailwind CSS and ShadCN UI.
- **Deploy Ready**: Fully compatible with Vercel, Netlify, and GitHub.

## Deployment Guide

### 1. Get a Gemini API Key
- Go to [Google AI Studio](https://aistudio.google.com/).
- Create a new API Key.

### 2. Environment Variables
In your deployment platform (Vercel/Netlify), add the following environment variable:
- `GOOGLE_GENAI_API_KEY`: Your API key from Google AI Studio.

### 3. Deploy
- Connect your GitHub repository to your host.
- The build command is `npm run build`.
- The output directory is `.next`.

## Development
To run locally:
1. Create a `.env` file with `GOOGLE_GENAI_API_KEY=your_key_here`.
2. Run `npm install`.
3. Run `npm run dev`.
