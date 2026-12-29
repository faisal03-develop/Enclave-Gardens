import { copy } from "@/content/copy";

const views = [
  { name: "garden", text: copy.scene.seeGarden },
  { name: "hall", text: copy.scene.seeHall },
] as const;
export type View = (typeof views)[number]["name"];

/** Two buttons that swap a drawing between the garden and the hall. */
export function ViewSwitch({ view, onView, className = "" }: {
  view: View;
  onView: (view: View) => void;
  className?: string;
}) {
  return (
    <div className={`flex justify-between ${className}`}>
      {views.map(({ name, text }) => (
        <button
          key={name}
          type="button"
          aria-pressed={view === name}
          onClick={() => onView(name)}
          className="min-h-11 cursor-pointer px-1 font-semibold underline decoration-2 underline-offset-6 aria-pressed:text-accent aria-pressed:decoration-4"
        >
          {text}
        </button>
      ))}
    </div>
  );
}
