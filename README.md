# Lumina Virtual Try-On

Lumina is an AI-powered virtual try-on application that allows users to upload a photo of themselves and virtually try on different dresses. It generates a realistic image preview and a cinematic video of the user wearing the selected dress.

## ✨ Features

- **Virtual Try-On**: Upload your photo and see yourself in different designer dresses.
- **AI-Powered Generation**: Uses Google's Gemini 3 Pro for image generation and Veo for video generation.
- **Cinematic Video**: Generates a 5-second fashion video of you modeling the dress with realistic movement.
- **Interactive UI**: Beautiful, card-stack based interface with smooth animations.
- **Real-time Customization**: Choose from different dresses and sizes.

## 🛠️ Tech Stack

- **Frontend**: React, TypeScript, Vite
- **Styling**: Tailwind CSS
- **AI Integration**: Google GenAI SDK (Gemini & Veo)

## 🚀 Getting Started

### Prerequisites

- Node.js installed
- A Google AI Studio API Key

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/holyofferings/TRIAL-ON-DRESSES.git
    cd TRIAL-ON-DRESSES
    ```

2.  Install dependencies:
    ```bash
    npm install
    ```

3.  Set up your API Key:
    - Create a `.env.local` file in the root directory.
    - Add your Google AI API key:
      ```env
      VITE_GEMINI_API_KEY=your_api_key_here
      ```
    - Alternatively, if you have the Antigravity Browser Extension, it can inject the key automatically.

4.  Run the development server:
    ```bash
    npm run dev
    ```

## 📸 Usage

1.  Click "Start Virtual Try-On".
2.  Upload a full-body photo of yourself.
3.  Select a dress from the collection.
4.  Choose your size.
5.  Click "Generate Preview" to see the AI-generated image.
6.  If you like the look, click "Good" to generate a cinematic video!

## 📄 License

MIT
