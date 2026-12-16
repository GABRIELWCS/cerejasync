type Props = {
  title: string;
  description: string;
  children: React.ReactNode;
};

import { SettingsNavigation } from "../SettingsNavigation";

export function SettingsLayout({
  title,
  description,
  children,
}: Props) {
  return (
    <div className="max-w-5xl">
      <SettingsNavigation />

      <h1 className="mt-8 text-3xl font-bold">
        {title}
      </h1>

      <p className="mt-2 text-gray-500">
        {description}
      </p>

      <div className="mt-8">
        {children}
      </div>
    </div>
  );
}