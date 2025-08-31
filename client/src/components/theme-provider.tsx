import React from "react";

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <div className="theme-transition">
      {children}
    </div>
  );
}

export const useTheme = () => {
  // Return empty object since we only have one theme now
  return {};
};
