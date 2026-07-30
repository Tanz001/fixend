
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function ThemeToggle() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "light" | "dark" || "light";
    setTheme(savedTheme);
    document.documentElement.classList.toggle("dark", savedTheme === "dark");
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleTheme}
      className="h-9 px-3 hover:bg-primary/10 transition-colors relative"
    >
      <div className="flex items-center space-x-2">
        <div className={`w-12 h-6 rounded-full transition-all duration-300 relative border ${
          theme === "dark" 
            ? "bg-primary border-primary" 
            : "bg-white border-muted-foreground/30 dark:bg-background dark:border-border"
        }`}>
          <div className={`absolute top-0.5 w-5 h-5 rounded-full transition-all duration-300 ${
            theme === "dark" 
              ? "translate-x-6 bg-white" 
              : "translate-x-0.5 bg-muted-foreground/60"
          }`} />
        </div>
        {/* <span className="text-xs font-medium hidden sm:inline">
          {theme === "light" ? "Light" : "Dark"}
        </span> */}
      </div>
    </Button>
  );
}
