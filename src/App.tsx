import { Router } from "./router/routes";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";

function App() {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <Router />
      <Toaster 
        position="bottom-right" 
        richColors={true}
      />
    </ThemeProvider>
  );
}

export default App;
