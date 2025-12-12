import { twMerge } from "tailwind-merge";

type TitleProps = {
  children: React.ReactNode;
  className?: string;
};

const Title = ({ children, className }: TitleProps) => {
  return (
    <h2 className={twMerge(`text-2xl font-medium text-blue-700 dark:text-blue-400`, className)}>
      {children}
    </h2>
  );
};

type SubtitleProps = {
  children: React.ReactNode;
  className?: string;
};

const Subtitle = ({ children, className }: SubtitleProps) => {
  return <h2 className={twMerge(`text-gray-400`, className)}>{children}</h2>;
};

export { Subtitle, Title };
