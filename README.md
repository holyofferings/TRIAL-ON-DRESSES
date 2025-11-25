# 👗 Lumina Virtual Try-On

An AI-powered virtual dress try-on application that lets you visualize how designer dresses look on you before making a purchase. Upload your photo, select a dress, and get instant AI-generated try-on images and cinematic videos!

## ✨ Features

- **🖼️ AI-Powered Try-On**: Upload your photo and see yourself wearing different dresses using Google's Gemini 3 Pro Image AI
- **🎬 Video Generation**: Create cinematic fashion videos using Veo 3 AI with realistic body movements
- **👗 Beautiful Dress Collection**: Pre-loaded with elegant Indian ethnic wear (Blue Floral Kurta, Yellow Anarkali, Red Floral Suit)
- **📏 Size Selection**: Choose between S, M, L sizes for accurate fitting visualization
- **🎨 Premium UI/UX**: Modern, responsive design with smooth animations and elegant aesthetics
- **🔄 Easy Try-On Flow**: Seamlessly try multiple dresses without re-uploading your photo

## 🚀 Demo

![Hero Section](public/demo-hero.png)

## 🛠️ Tech Stack

- **Frontend**: React + TypeScript
- **Build Tool**: Vite
- **Styling**: Vanilla CSS with modern design patterns
- **AI Models**: 
  - Gemini 3 Pro Image (Nano Banana Pro) for image generation
  - Veo 3.1 Fast for video generation
- **Icons**: Lucide React

## 📋 Prerequisites

- Node.js (v16 or higher)
- A Google AI API Key (get one at [Google AI Studio](https://aistudio.google.com))

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/holyofferings/TRIAL-ON-DRESSES.git
   cd TRIAL-ON-DRESSES
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up your API key**
   
   Create a `.env.local` file in the root directory:
   ```env
   VITE_GEMINI_API_KEY=your_google_ai_api_key_here
   ```
   
   > ⚠️ **Important**: Never commit your `.env.local` file to GitHub. It's already in `.gitignore`.

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to `http://localhost:3000`

## 📖 How to Use

1. **Start**: Click "Start Virtual Try-On" on the hero page
2. **Upload**: Upload a clear, front-facing photo of yourself
3. **Customize**: Select your desired dress and size
4. **Preview**: Click "Generate Preview" to see the AI-generated try-on image
5. **Video**: If satisfied, click "Good" to generate a cinematic video
6. **Try More**: Click "Try Another Dress" to try different styles without re-uploading

## 🎨 Customization

### Adding Your Own Dresses

Edit `constants.ts` to add more dress options:

```typescript
{
  id: DressColor.YOUR_COLOR,
  name: "Your Dress Name",
  imageSrc: "/images/your-dress.jpg",
  description: "Description of the dress",
  promptDescription: "Detailed AI prompt description for accurate generation"
}
```

Add dress images to `public/images/`

### Styling

- Global styles: `index.tsx` (CSS-in-JS)
- Components: `components/` directory
- Main app layout: `App.tsx`

## 🏗️ Project Structure

```
lumina-virtual-try-on/
├── public/
│   └── images/          # Dress images
├── components/          # React components
│   ├── Button.tsx
│   └── StepIndicator.tsx
├── services/
│   └── aiService.ts     # AI API integration
├── App.tsx              # Main application component
├── constants.ts         # Dress options and configurations
├── types.ts             # TypeScript type definitions
├── index.tsx            # Entry point with global styles
├── vite.config.ts       # Vite configuration
└── package.json
```

## 🔐 Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `VITE_GEMINI_API_KEY` | Your Google AI API key | Yes |

## 🚀 Deployment

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` directory.

### Deploy to Vercel, Netlify, or other platforms

1. Connect your GitHub repository
2. Set the environment variable `VITE_GEMINI_API_KEY`
3. Deploy!

## 🎯 API Usage

This app uses the following Google AI models:

- **Image Generation**: `gemini-3-pro-image-preview` (Nano Banana Pro)
- **Video Generation**: `veo-3.1-fast-generate-preview` (Veo 3 Fast)

Make sure your API key has access to these models.

## 🐛 Troubleshooting

### "API key not valid" Error
- Check that your `.env.local` file has the correct variable name: `VITE_GEMINI_API_KEY`
- Restart the dev server after changing environment variables
- Verify your API key is active at [Google AI Studio](https://aistudio.google.com)

### Images Not Loading
- Ensure images are in `public/images/` directory
- Check that image paths in `constants.ts` start with `/images/`
- Clear browser cache and reload

### Build Errors
- Delete `node_modules/` and `package-lock.json`
- Run `npm install` again
- Ensure Node.js version is 16 or higher

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Google AI for Gemini and Veo models
- React and Vite teams
- Lucide for beautiful icons

## 👨‍💻 Author

Created by Nikhil Prasad

## 🌟 Show Your Support

If you like this project, please give it a ⭐ on GitHub!

---

**Built with ❤️ using AI and modern web technologies**
