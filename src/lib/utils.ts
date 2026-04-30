export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function safeRedirectPath(input?: string | null) {
  if (!input) {
    return "/";
  }

  return input.startsWith("/") && !input.startsWith("//") ? input : "/";
}

export function buildLoginRedirect(destination: string) {
  return `/login?redirect=${encodeURIComponent(destination)}`;
}

export function formatDate(date: Date | string) {
  const value = typeof date === "string" ? new Date(date) : date;

  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(value);
}
