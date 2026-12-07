export default function SimpleAIChatLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex h-dvh bg-neutral-100 dark:bg-neutral-950">
      {children}
    </main>
  );
}
