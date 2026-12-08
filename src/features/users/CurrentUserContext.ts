import { createContext, useContext } from "react";
import type { User } from "./users";

type CurrentUserValue = {
  user: User;
  changeUser: (id: string) => void;
};

// Empieza en null: "nadie lo ha provisto"
export const CurrentUserContext = createContext<CurrentUserValue | null>(null);

export function useCurrentUser() {
  const context = useContext(CurrentUserContext);
  if (context === null) {
    throw new Error("useCurrentUser tiene que estar dentro de <CurrentUserProvider>");
  }
  return context;
}