# **App Name**: Sarvam AI

## Core Features:

- Initial Greeting: Display a centered greeting text: 'Hello Prince!' on app launch, with an animated fade-in effect.
- Chat Interface: A scrollable chat area to display user and AI messages.
- User Message Display: Display user messages on the right side in blue, rounded message bubbles.
- AI Message Display: Display AI messages on the left side in grey, rounded message bubbles.
- Input Bar: A bottom input bar with a text input field and a send button. Shows an animated loading indicator while waiting for response.
- Gemini Pro Integration: Utilize the Gemini Pro model via Firebase Cloud Functions to generate AI responses based on the user's input, limiting the output to 512 tokens.
- Error Handling: Display an error message: 'Something went wrong. Try again.' if the API call fails.

## Style Guidelines:

- Primary color: Dark shade of gray (#212121) to emulate a sleek, modern, dark UI. Base the entire color scheme off of the image provided by the user, so it's accurately preserved.
- Background color: A darker shade of gray (#121212) to complement the primary color and enhance the dark theme.
- Accent color: Light grey/white (#FFFFFF) for text and interactive elements to provide a crisp contrast against the dark background.
- Body and headline font: 'Inter' (sans-serif) for a clean and modern aesthetic, suitable for both headlines and body text, so that both will match the design of the UI given by the user. 'Inter' looks like the font being used by the user.
- Use simple, minimalist icons in white to maintain the clean and modern aesthetic of the app, resembling the same aesthetic of the original user request. This approach mirrors the clean aesthetic seen in the original design provided.
- Ensure a responsive layout that adapts to different screen sizes, maintaining the centered alignment of elements as showcased in the original UI. A bottom-aligned input field is to maintain the original UX design.
- Implement subtle animations such as a fade-in effect on initial greeting load, a loading animation while the chatbot is processing, and smooth transitions for user interactions.